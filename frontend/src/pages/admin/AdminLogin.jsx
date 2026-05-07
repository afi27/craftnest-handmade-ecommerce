import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    email: "admin@craftnest.com",
    password: "Admin@123",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError("");

      await login(formData.email, formData.password);

      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="hidden bg-muted-surface p-10 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-white">
            C
          </div>

          <div>
            <h1 className="font-heading text-3xl font-bold text-primary">
              CraftNest
            </h1>
            <p className="text-sm font-semibold text-text-muted">
              Handmade Store Admin
            </p>
          </div>
        </Link>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Admin Control
          </p>

          <h2 className="mt-4 max-w-xl text-5xl font-extrabold leading-tight text-text-dark">
            Manage handmade products, orders, messages, and store content.
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-text-muted">
            This admin panel allows the store owner to manage products,
            categories, customer orders, and contact messages from one place.
          </p>
        </div>

        <p className="text-sm font-semibold text-text-muted">
          © {new Date().getFullYear()} CraftNest Admin Panel
        </p>
      </section>

      <section className="flex items-center justify-center px-4 py-10">
        <div className="card-soft w-full max-w-md p-8">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Admin Login
            </p>

            <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
              Welcome Back
            </h1>

            <p className="mt-3 text-text-muted">
              Sign in to manage your CraftNest store.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="admin@craftnest.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-text-dark">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="Admin@123"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Logging in..." : "Login to Dashboard"}
            </button>
          </form>

          <Link
            to="/"
            className="mt-6 inline-flex w-full justify-center text-sm font-bold text-primary"
          >
            Back to Store
          </Link>
        </div>
      </section>
    </main>
  );
}