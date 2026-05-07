import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../../api/productApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getProducts();
      setProducts(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while fetching products."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setActionLoadingId(productId);
      setError("");
      setSuccessMessage("");

      await deleteProduct(productId);

      setProducts((prev) => prev.filter((product) => product.id !== productId));
      setSuccessMessage("Product deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete product. It may be attached to an order."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isLoading) {
    return <Loader text="Loading admin products..." />;
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Product Management
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
            Products
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-text-muted">
            View, edit, delete, and add handmade products for your store.
          </p>
        </div>

        <Link to="/admin/products/add" className="btn-primary">
          Add Product
        </Link>
      </div>

      {successMessage && (
        <div className="mb-5 rounded-2xl border border-success bg-green-50 p-4 text-sm font-semibold text-success">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {products.length === 0 ? (
        <EmptyState
          title="No products found"
          message="Start by adding your first handmade product."
          buttonText="Add Product"
          buttonLink="/admin/products/add"
        />
      ) : (
        <div className="card-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-muted-surface text-sm text-text-muted">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Featured</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-border-soft text-sm"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-16 w-16 rounded-2xl object-cover"
                        />

                        <div>
                          <p className="font-bold text-text-dark">
                            {product.name}
                          </p>
                          <p className="mt-1 line-clamp-1 max-w-[280px] text-text-muted">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-semibold text-text-dark">
                        {product.category?.name || "No category"}
                      </p>
                      <p className="text-text-muted">
                        {product.subcategory?.name || "No subcategory"}
                      </p>
                    </td>

                    <td className="px-6 py-4 font-bold text-primary">
                      Rs. {Number(product.price).toLocaleString()}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          product.stock > 0
                            ? "bg-green-50 text-success"
                            : "bg-red-50 text-danger"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
                        {product.isFeatured ? "Yes" : "No"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          className="rounded-full bg-muted-surface px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          disabled={actionLoadingId === product.id}
                          onClick={() => handleDelete(product.id)}
                          className="rounded-full border border-danger px-4 py-2 text-xs font-bold text-danger transition hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {actionLoadingId === product.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}