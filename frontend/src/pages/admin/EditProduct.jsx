import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById, updateProduct } from "../../api/productApi";
import ProductForm from "../../components/admin/ProductForm";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsPageLoading(true);
        setError("");

        const response = await getProductById(id);
        setProduct(response.data.product);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong while fetching product."
        );
      } finally {
        setIsPageLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleUpdateProduct = async (productData) => {
    try {
      setIsSubmitting(true);
      setError("");

      await updateProduct(id, productData);

      navigate("/admin/products");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while updating product."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPageLoading) {
    return <Loader text="Loading product for editing..." />;
  }

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        message={error || "The product you want to edit does not exist."}
        buttonText="Back to Products"
        buttonLink="/admin/products"
      />
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Product Management
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
            Edit Product
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-text-muted">
            Update product information, price, stock, image, and featured
            status.
          </p>
        </div>

        <Link to="/admin/products" className="btn-outline">
          Back to Products
        </Link>
      </div>

      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      <ProductForm
        initialData={product}
        onSubmit={handleUpdateProduct}
        submitLabel="Update Product"
        isSubmitting={isSubmitting}
      />
    </div>
  );
}