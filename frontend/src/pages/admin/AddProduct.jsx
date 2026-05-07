import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../../api/productApi";
import ProductForm from "../../components/admin/ProductForm";

export default function AddProduct() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleCreateProduct = async (productData) => {
    try {
      setIsSubmitting(true);
      setError("");

      await createProduct(productData);

      navigate("/admin/products");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while creating product."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Product Management
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
          Add Product
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-text-muted">
          Add a new handmade item with category, subcategory, image, price,
          stock, and featured status.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      <ProductForm
        onSubmit={handleCreateProduct}
        submitLabel="Create Product"
        isSubmitting={isSubmitting}
      />
    </div>
  );
}