import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminNavbar() {
  const navigate = useNavigate();
  const { admin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-soft bg-background/90 backdrop-blur">
      <div className="flex min-h-20 items-center justify-between gap-4 px-5 md:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Admin Dashboard
          </p>
          <h1 className="text-xl font-bold text-text-dark md:text-2xl">
            Welcome, {admin?.name || "Admin"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hidden rounded-full border border-border-soft px-5 py-2.5 text-sm font-bold text-text-dark transition hover:border-primary hover:text-primary sm:inline-flex"
          >
            View Store
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}