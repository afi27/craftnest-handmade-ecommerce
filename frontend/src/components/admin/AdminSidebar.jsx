import { NavLink } from "react-router-dom";

const sidebarLinks = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
  },
  {
    label: "Products",
    path: "/admin/products",
  },
  {
    label: "Add Product",
    path: "/admin/products/add",
  },
  {
    label: "Orders",
    path: "/admin/orders",
  },
  {
    label: "Messages",
    path: "/admin/messages",
  },
  {
    label: "Categories",
    path: "/admin/categories",
  },
];

export default function AdminSidebar() {
  const linkClass = ({ isActive }) =>
    `rounded-2xl px-4 py-3 text-sm font-bold transition ${
      isActive
        ? "bg-primary text-white"
        : "text-text-muted hover:bg-muted-surface hover:text-primary"
    }`;

  return (
    <aside className="hidden min-h-screen w-72 border-r border-border-soft bg-surface p-5 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-white">
          C
        </div>

        <div>
          <h2 className="font-heading text-2xl font-bold text-primary">
            CraftNest
          </h2>
          <p className="text-xs font-semibold text-text-muted">Admin Panel</p>
        </div>
      </div>

      <nav className="grid gap-2">
        {sidebarLinks.map((link) => (
          <NavLink key={link.path} to={link.path} className={linkClass}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}