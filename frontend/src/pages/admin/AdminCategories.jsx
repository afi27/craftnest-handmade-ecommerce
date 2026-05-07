import { useEffect, useState } from "react";
import {
  createCategory,
  createSubcategory,
  deleteCategory,
  deleteSubcategory,
  getCategories,
} from "../../api/categoryApi";
import Loader from "../../components/common/Loader";

const initialCategoryForm = {
  name: "",
  description: "",
  image: "",
};

const initialSubcategoryForm = {
  name: "",
  categoryId: "",
};

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [categoryForm, setCategoryForm] = useState(initialCategoryForm);
  const [subcategoryForm, setSubcategoryForm] = useState(initialSubcategoryForm);

  const [isLoading, setIsLoading] = useState(true);
  const [isCategorySubmitting, setIsCategorySubmitting] = useState(false);
  const [isSubcategorySubmitting, setIsSubcategorySubmitting] = useState(false);
  const [actionLoading, setActionLoading] = useState("");

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getCategories();
      setCategories(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while fetching categories."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryChange = (event) => {
    const { name, value } = event.target;

    setCategoryForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubcategoryChange = (event) => {
    const { name, value } = event.target;

    setSubcategoryForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateCategory = async (event) => {
    event.preventDefault();

    try {
      setIsCategorySubmitting(true);
      setError("");
      setSuccessMessage("");

      await createCategory(categoryForm);

      setCategoryForm(initialCategoryForm);
      setSuccessMessage("Category created successfully.");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create category. Please try again."
      );
    } finally {
      setIsCategorySubmitting(false);
    }
  };

  const handleCreateSubcategory = async (event) => {
    event.preventDefault();

    try {
      setIsSubcategorySubmitting(true);
      setError("");
      setSuccessMessage("");

      await createSubcategory({
        name: subcategoryForm.name,
        categoryId: Number(subcategoryForm.categoryId),
      });

      setSubcategoryForm(initialSubcategoryForm);
      setSuccessMessage("Subcategory created successfully.");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create subcategory. Please try again."
      );
    } finally {
      setIsSubcategorySubmitting(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    const confirmed = window.confirm(
      "Deleting a category will also delete its subcategories and related products. Are you sure?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(`category-${categoryId}`);
      setError("");
      setSuccessMessage("");

      await deleteCategory(categoryId);

      setSuccessMessage("Category deleted successfully.");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete category. It may be attached to orders/products."
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleDeleteSubcategory = async (subcategoryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this subcategory?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(`subcategory-${subcategoryId}`);
      setError("");
      setSuccessMessage("");

      await deleteSubcategory(subcategoryId);

      setSuccessMessage("Subcategory deleted successfully.");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete subcategory. Please try again."
      );
    } finally {
      setActionLoading("");
    }
  };

  if (isLoading) {
    return <Loader text="Loading categories..." />;
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Category Management
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
          Categories & Subcategories
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-text-muted">
          Add categories and subcategories so products can be organized clearly
          on the customer side.
        </p>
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

      <section className="grid gap-8 xl:grid-cols-2">
        <form onSubmit={handleCreateCategory} className="card-soft p-6">
          <h2 className="text-2xl font-bold text-text-dark">Add Category</h2>

          <div className="mt-6 grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Category Name
              </label>
              <input
                type="text"
                name="name"
                value={categoryForm.name}
                onChange={handleCategoryChange}
                required
                className="input-field"
                placeholder="Example: Handmade Jewelry"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Description
              </label>
              <textarea
                name="description"
                value={categoryForm.description}
                onChange={handleCategoryChange}
                rows="4"
                className="input-field resize-none"
                placeholder="Write category description..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                value={categoryForm.image}
                onChange={handleCategoryChange}
                className="input-field"
                placeholder="https://example.com/category.jpg"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isCategorySubmitting}
            className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isCategorySubmitting ? "Adding..." : "Add Category"}
          </button>
        </form>

        <form onSubmit={handleCreateSubcategory} className="card-soft p-6">
          <h2 className="text-2xl font-bold text-text-dark">Add Subcategory</h2>

          <div className="mt-6 grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Parent Category
              </label>

              <select
                name="categoryId"
                value={subcategoryForm.categoryId}
                onChange={handleSubcategoryChange}
                required
                className="input-field"
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Subcategory Name
              </label>

              <input
                type="text"
                name="name"
                value={subcategoryForm.name}
                onChange={handleSubcategoryChange}
                required
                className="input-field"
                placeholder="Example: Earrings"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubcategorySubmitting}
            className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubcategorySubmitting ? "Adding..." : "Add Subcategory"}
          </button>
        </form>
      </section>

      <section className="mt-8">
        <h2 className="mb-5 text-2xl font-bold text-text-dark">
          Existing Categories
        </h2>

        <div className="grid gap-5">
          {categories.map((category) => (
            <article key={category.id} className="card-soft p-6">
              <div className="grid gap-5 lg:grid-cols-[120px_1fr_auto]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-28 w-full rounded-3xl object-cover lg:w-28"
                />

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold text-text-dark">
                      {category.name}
                    </h3>

                    <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
                      {category._count?.products || 0} products
                    </span>
                  </div>

                  <p className="mt-3 leading-7 text-text-muted">
                    {category.description || "No description provided."}
                  </p>

                  {category.subcategories?.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.subcategories.map((subcategory) => (
                        <span
                          key={subcategory.id}
                          className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-text-dark"
                        >
                          {subcategory.name}

                          <button
                            type="button"
                            disabled={
                              actionLoading === `subcategory-${subcategory.id}`
                            }
                            onClick={() => handleDeleteSubcategory(subcategory.id)}
                            className="text-danger"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm font-semibold text-text-muted">
                      No subcategories yet.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={actionLoading === `category-${category.id}`}
                  onClick={() => handleDeleteCategory(category.id)}
                  className="h-fit rounded-full border border-danger px-4 py-2 text-sm font-bold text-danger transition hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {actionLoading === `category-${category.id}`
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}