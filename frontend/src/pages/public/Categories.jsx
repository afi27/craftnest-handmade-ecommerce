import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../api/categoryApi";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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

    fetchCategories();
  }, []);

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Handmade Categories
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
            Shop by Category
          </h1>

          <p className="mt-4 leading-7 text-text-muted">
            Explore handmade products by category and discover jewelry, home
            decor, gifts, crochet items, natural care, and creative crafts.
          </p>
        </div>

        {isLoading && <Loader text="Loading categories..." />}

        {!isLoading && error && (
          <div className="card-soft p-6 text-danger">
            <p className="font-bold">Error</p>
            <p className="mt-2">{error}</p>
          </div>
        )}

        {!isLoading && !error && categories.length === 0 && (
          <EmptyState
            title="No categories found"
            message="There are no categories available right now."
          />
        )}

        {!isLoading && !error && categories.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <article key={category.id} className="card-soft overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-muted-surface">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-bold text-text-dark">
                      {category.name}
                    </h2>

                    <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
                      {category._count?.products || 0} items
                    </span>
                  </div>

                  <p className="line-clamp-2 min-h-[56px] leading-7 text-text-muted">
                    {category.description}
                  </p>

                  {category.subcategories?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.subcategories.slice(0, 4).map((subcategory) => (
                        <span
                          key={subcategory.id}
                          className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-text-dark"
                        >
                          {subcategory.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    to={`/products?categoryId=${category.id}`}
                    className="btn-primary mt-6 w-full"
                  >
                    View Products
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}