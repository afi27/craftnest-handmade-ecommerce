import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Categories", path: "/categories" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-primary ${
      isActive ? "text-primary" : "text-text-dark"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-background/90 backdrop-blur">
      <nav className="container-custom flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-white">
            C
          </div>

          <div>
            <h1 className="font-heading text-2xl font-bold leading-none text-primary">
              CraftNest
            </h1>
            <p className="text-xs font-medium text-text-muted">
              Handmade Store
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/wishlist" className="btn-outline px-5 py-2.5">
            Wishlist ({wishlistCount})
          </Link>

          <Link to="/cart" className="btn-primary px-5 py-2.5">
            Cart ({cartCount})
          </Link>

          <Link
            to="/admin/login"
            className="rounded-full border border-border-soft px-5 py-2.5 text-sm font-bold text-text-dark transition hover:border-primary hover:text-primary"
          >
            Admin
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-xl border border-border-soft px-4 py-2 text-sm font-bold text-primary lg:hidden"
        >
          Menu
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-border-soft bg-background lg:hidden">
          <div className="container-custom flex flex-col gap-4 py-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="grid gap-3 pt-2">
              <Link
                to="/wishlist"
                onClick={() => setIsOpen(false)}
                className="btn-outline"
              >
                Wishlist ({wishlistCount})
              </Link>

              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="btn-primary"
              >
                Cart ({cartCount})
              </Link>

              <Link
                to="/admin/login"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-border-soft px-5 py-3 text-center text-sm font-bold text-text-dark"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}