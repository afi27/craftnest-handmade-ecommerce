import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFeaturedProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import Loader from "../../components/common/Loader";
import ProductGrid from "../../components/product/ProductGrid";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setIsLoadingProducts(true);
        setIsLoadingCategories(true);

        const [featuredResponse, categoriesResponse] = await Promise.all([
          getFeaturedProducts(),
          getCategories(),
        ]);

        setFeaturedProducts(featuredResponse.data || []);
        setCategories(categoriesResponse.data || []);
      } catch (error) {
        setFeaturedProducts([]);
        setCategories([]);
      } finally {
        setIsLoadingProducts(false);
        setIsLoadingCategories(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <main>
      <section className="container-custom py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-primary">
              CraftNest Handmade Store
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-text-dark md:text-6xl">
              Handmade pieces for meaningful homes and heartfelt gifts.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text-muted md:text-lg">
              Discover warm, creative, and carefully crafted handmade products
              made for gifting, decorating, and everyday joy.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                Shop Products
              </Link>

              <Link to="/categories" className="btn-outline">
                View Categories
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-border-soft bg-surface p-5">
                <h3 className="text-3xl font-extrabold text-primary">100%</h3>
                <p className="mt-2 text-sm font-semibold text-text-muted">
                  Handmade feel
                </p>
              </div>

              <div className="rounded-3xl border border-border-soft bg-surface p-5">
                <h3 className="text-3xl font-extrabold text-primary">COD</h3>
                <p className="mt-2 text-sm font-semibold text-text-muted">
                  Cash on delivery
                </p>
              </div>

              <div className="rounded-3xl border border-border-soft bg-surface p-5">
                <h3 className="text-3xl font-extrabold text-primary">Easy</h3>
                <p className="mt-2 text-sm font-semibold text-text-muted">
                  Simple checkout
                </p>
              </div>
            </div>
          </div>

          <div className="card-soft overflow-hidden p-3">
            <img
              src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=1400&auto=format&fit=crop"
              alt="Handmade craft products"
              className="h-[420px] w-full rounded-[20px] object-cover md:h-[560px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted-surface py-14">
        <div className="container-custom grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Handmade Quality",
              text: "Every item is selected with care and created with a personal touch.",
            },
            {
              title: "Thoughtful Gifts",
              text: "Perfect pieces for birthdays, events, home decor, and special memories.",
            },
            {
              title: "Simple Shopping",
              text: "Browse products, add to cart, and place orders easily with cash on delivery.",
            },
          ].map((item) => (
            <div key={item.title} className="card-soft p-6">
              <h3 className="text-2xl font-bold text-text-dark">
                {item.title}
              </h3>
              <p className="mt-3 leading-7 text-text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-custom py-14 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Shop by Category
            </p>

            <h2 className="mt-3 text-4xl font-extrabold text-text-dark">
              Popular Handmade Categories
            </h2>
          </div>

          <Link to="/categories" className="btn-outline">
            View All Categories
          </Link>
        </div>

        {isLoadingCategories ? (
          <Loader text="Loading categories..." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                to={`/products?categoryId=${category.id}`}
                className="card-soft group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted-surface">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-text-dark transition group-hover:text-primary">
                    {category.name}
                  </h3>

                  <p className="mt-3 line-clamp-2 leading-7 text-text-muted">
                    {category.description}
                  </p>

                  <p className="mt-5 text-sm font-bold text-primary">
                    {category._count?.products || 0} products available
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-muted-surface py-14 md:py-20">
        <div className="container-custom">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
                Featured Products
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-text-dark">
                Loved Handmade Picks
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-text-muted">
                A small collection of selected handmade products that are
                perfect for gifts, home styling, and everyday use.
              </p>
            </div>

            <Link to="/products" className="btn-primary">
              Shop All Products
            </Link>
          </div>

          {isLoadingProducts ? (
            <Loader text="Loading featured products..." />
          ) : (
            <ProductGrid products={featuredProducts.slice(0, 6)} />
          )}
        </div>
      </section>

      <section className="container-custom py-14 md:py-20">
        <div className="card-soft grid gap-8 overflow-hidden p-8 md:p-10 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Why CraftNest?
            </p>

            <h2 className="mt-3 text-4xl font-extrabold text-text-dark">
              A simple store for handmade products with a warm shopping
              experience.
            </h2>

            <p className="mt-5 leading-8 text-text-muted">
              CraftNest is designed for homemade and handcrafted items. It keeps
              shopping simple: customers browse products, add items to cart,
              submit an order, and the admin manages products, orders,
              categories, and messages from the dashboard.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-outline">
                Learn More
              </Link>

              <Link to="/contact" className="btn-primary">
                Contact Store
              </Link>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1200&auto=format&fit=crop"
            alt="Handmade gift packaging"
            className="h-[360px] w-full rounded-[22px] object-cover"
          />
        </div>
      </section>
    </main>
  );
}