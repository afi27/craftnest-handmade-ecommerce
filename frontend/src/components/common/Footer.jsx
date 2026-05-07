import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border-soft bg-muted-surface">
      <div className="container-custom grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="font-heading text-3xl font-bold text-primary">
            CraftNest
          </h2>

          <p className="mt-4 max-w-md leading-7 text-text-muted">
            A warm handmade e-commerce store for meaningful homes, thoughtful
            gifting, and carefully crafted everyday pieces.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-surface px-4 py-2 text-xs font-bold text-primary">
              Handmade Products
            </span>

            <span className="rounded-full bg-surface px-4 py-2 text-xs font-bold text-primary">
              Cash on Delivery
            </span>

            <span className="rounded-full bg-surface px-4 py-2 text-xs font-bold text-primary">
              Admin Managed
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-text-dark">Quick Links</h3>

          <div className="mt-4 grid gap-3 text-sm font-medium text-text-muted">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-text-dark">Customer</h3>

          <div className="mt-4 grid gap-3 text-sm font-medium text-text-muted">
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/checkout">Checkout</Link>
            <Link to="/admin/login">Admin Login</Link>
          </div>

          <div className="mt-6 text-sm font-medium text-text-muted">
            <p>Email: support@craftnest.com</p>
            <p className="mt-2">Location: Gujrat, Pakistan</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border-soft py-5 text-center text-sm font-medium text-text-muted">
        © {new Date().getFullYear()} CraftNest. Handmade with care.
      </div>
    </footer>
  );
}