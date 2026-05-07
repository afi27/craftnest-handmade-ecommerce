import { Link } from "react-router-dom";

export default function About() {
  return (
    <main>
      <section className="container-custom py-12 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              About CraftNest
            </p>

            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-text-dark md:text-6xl">
              A warm digital home for handmade creativity.
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-text-muted">
              CraftNest is a handmade e-commerce website created for selling
              homemade, handcrafted, and creative products in a clean and simple
              online store. The project focuses on product browsing, category
              organization, cart management, checkout, and admin product
              control.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                Explore Products
              </Link>

              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="card-soft overflow-hidden p-3">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop"
              alt="Handmade home decor"
              className="h-[420px] w-full rounded-[20px] object-cover md:h-[520px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted-surface py-14 md:py-20">
        <div className="container-custom">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Project Purpose
            </p>

            <h2 className="mt-3 text-4xl font-extrabold text-text-dark">
              What this website provides
            </h2>

            <p className="mt-4 leading-7 text-text-muted">
              The website gives customers an easy way to view handmade
              products, filter them by category, add items to cart or wishlist,
              and place orders through cash on delivery.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Customer Storefront",
                text: "Customers can browse products, see details, use cart, wishlist, checkout, and contact the store.",
              },
              {
                title: "Admin Dashboard",
                text: "Admin can manage products, categories, subcategories, orders, and customer messages.",
              },
              {
                title: "Backend Database",
                text: "Products, categories, orders, and contact messages are stored in a real SQLite database through Prisma.",
              },
            ].map((item) => (
              <article key={item.title} className="card-soft p-6">
                <h3 className="text-2xl font-bold text-text-dark">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card-soft p-8">
            <h2 className="text-3xl font-bold text-text-dark">
              Main Objectives
            </h2>

            <ul className="mt-6 grid gap-4 leading-7 text-text-muted">
              <li>To provide an online platform for handmade products.</li>
              <li>To organize products by categories and subcategories.</li>
              <li>To allow customers to add products to cart and wishlist.</li>
              <li>To allow customers to place cash-on-delivery orders.</li>
              <li>To allow admin to add, edit, and delete products.</li>
              <li>To allow admin to view orders and contact messages.</li>
            </ul>
          </div>

          <div className="card-soft p-8">
            <h2 className="text-3xl font-bold text-text-dark">
              Technologies Used
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "React",
                "Vite",
                "Tailwind CSS",
                "React Router",
                "Axios",
                "Node.js",
                "Express.js",
                "Prisma ORM",
                "SQLite",
                "JWT Auth",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-muted-surface px-4 py-2 text-sm font-bold text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-6 leading-7 text-text-muted">
              This stack was selected because it is fast for development,
              simple to explain, and suitable for a complete full-stack MVP.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}