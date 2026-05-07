import { useEffect, useMemo, useState } from "react";
import { getCategories, getSubcategoriesByCategory } from "../../api/categoryApi";

const initialForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  stock: "",
  categoryId: "",
  subcategoryId: "",
  isFeatured: false,
};

export default function ProductForm({
  initialData,
  onSubmit,
  submitLabel = "Save Product",
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedCategoryId = useMemo(() => {
    return formData.categoryId;
  }, [formData.categoryId]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        price: initialData.price || "",
        image: initialData.image || "",
        stock: initialData.stock || "",
        categoryId: initialData.categoryId || "",
        subcategoryId: initialData.subcategoryId || "",
        isFeatured: Boolean(initialData.isFeatured),
      });
    }
  }, [initialData]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsCategoryLoading(true);
        setError("");

        const response = await getCategories();
        setCategories(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to fetch categories. Please try again."
        );
      } finally {
        setIsCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        if (!selectedCategoryId) {
          setSubcategories([]);
          setFormData((prev) => ({
            ...prev,
            subcategoryId: "",
          }));
          return;
        }

        const response = await getSubcategoriesByCategory(selectedCategoryId);
        setSubcategories(response.data || []);
      } catch (err) {
        setSubcategories([]);
      }
    };

    fetchSubcategories();
  }, [selectedCategoryId]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      image: formData.image,
      stock: Number(formData.stock),
      categoryId: Number(formData.categoryId),
      subcategoryId: formData.subcategoryId
        ? Number(formData.subcategoryId)
        : null,
      isFeatured: Boolean(formData.isFeatured),
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="card-soft p-6 md:p-8">
      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Product Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="Enter product name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Price
          </label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            className="input-field"
            placeholder="1200"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Stock
          </label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            min="0"
            className="input-field"
            placeholder="10"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Image URL
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Category
          </label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
            disabled={isCategoryLoading}
            className="input-field"
          >
            <option value="">
              {isCategoryLoading ? "Loading categories..." : "Select category"}
            </option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Subcategory
          </label>
          <select
            name="subcategoryId"
            value={formData.subcategoryId || ""}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select subcategory</option>

            {subcategories.map((subcategory) => (
              <option key={subcategory.id} value={subcategory.id}>
                {subcategory.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-bold text-text-dark">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            className="input-field resize-none"
            placeholder="Write product description..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border-soft bg-muted-surface p-4">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="h-5 w-5 accent-primary"
            />
            <span className="font-bold text-text-dark">
              Mark this product as featured
            </span>
          </label>
        </div>
      </div>

      {formData.image && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-bold text-text-dark">
            Image Preview
          </p>
          <img
            src={formData.image}
            alt="Product preview"
            className="h-52 w-full rounded-3xl border border-border-soft object-cover md:w-96"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}