import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import Loader from "../../components/common/Loader";
import ProductFilters from "../../components/product/ProductFilters";
import ProductGrid from "../../components/product/ProductGrid";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategoryId = searchParams.get("categoryId") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [sort, setSort] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const params = useMemo(() => {
    const query = {};

    if (search.trim()) query.search = search.trim();
    if (categoryId) query.categoryId = categoryId;
    if (sort) query.sort = sort;

    return query;
  }, [search, categoryId, sort]);

  useEffect(() => {
    const nextParams = {};

    if (categoryId) {
      nextParams.categoryId = categoryId;
    }

    setSearchParams(nextParams, { replace: true });
  }, [categoryId, setSearchParams]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [productsResponse, categoriesResponse] = await Promise.all([
          getProducts(params),
          getCategories(),
        ]);

        setProducts(productsResponse.data || []);
        setCategories(categoriesResponse.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong while fetching products."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, [params]);

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Shop Handmade
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
            Explore Products
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-text-muted">
            Browse handmade jewelry, gifts, decor, crochet items, natural care
            products, and creative craft pieces.
          </p>
        </div>

        <ProductFilters
          search={search}
          setSearch={setSearch}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          sort={sort}
          setSort={setSort}
          categories={categories}
        />

        {isLoading && <Loader text="Loading handmade products..." />}

        {!isLoading && error && (
          <div className="card-soft p-6 text-danger">
            <p className="font-bold">Error</p>
            <p className="mt-2">{error}</p>
          </div>
        )}

        {!isLoading && !error && <ProductGrid products={products} />}
      </section>
    </main>
  );
}