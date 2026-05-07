import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdminDashboardStats } from "../../api/adminApi";
import Loader from "../../components/common/Loader";
import StatCard from "../../components/admin/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await getAdminDashboardStats();

        setStats(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong while fetching dashboard stats."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return <Loader text="Loading admin dashboard..." />;
  }

  if (error) {
    return (
      <div className="card-soft p-6 text-danger">
        <p className="font-bold">Dashboard Error</p>
        <p className="mt-2">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Overview
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
            Store Dashboard
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-text-muted">
            Track products, categories, customer orders, contact messages, and
            store revenue from one place.
          </p>
        </div>

        <Link to="/admin/products/add" className="btn-primary">
          Add Product
        </Link>
      </div>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Products"
          value={stats?.totalProducts || 0}
          helper="Products available in store"
        />

        <StatCard
          title="Categories"
          value={stats?.totalCategories || 0}
          helper={`${stats?.totalSubcategories || 0} subcategories`}
        />

        <StatCard
          title="Total Orders"
          value={stats?.totalOrders || 0}
          helper={`${stats?.pendingOrders || 0} pending orders`}
        />

        <StatCard
          title="Messages"
          value={stats?.totalMessages || 0}
          helper="Customer contact messages"
        />

        <StatCard
          title="Delivered"
          value={stats?.deliveredOrders || 0}
          helper="Successfully delivered orders"
        />

        <StatCard
          title="Revenue"
          value={`Rs. ${Number(stats?.totalRevenue || 0).toLocaleString()}`}
          helper="Excluding cancelled orders"
        />

        <StatCard
          title="Pending Orders"
          value={stats?.pendingOrders || 0}
          helper="Orders needing admin action"
        />

        <StatCard
          title="Quick Access"
          value="Admin"
          helper="Manage products, orders, and messages"
        />
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[1fr_360px]">
        <div className="card-soft overflow-hidden">
          <div className="border-b border-border-soft p-6">
            <h2 className="text-2xl font-bold text-text-dark">
              Recent Orders
            </h2>
            <p className="mt-2 text-sm font-medium text-text-muted">
              Latest customer orders placed on the store.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-muted-surface text-sm text-text-muted">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {stats?.recentOrders?.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-border-soft text-sm"
                    >
                      <td className="px-6 py-4 font-bold text-primary">
                        #{order.id}
                      </td>
                      <td className="px-6 py-4 text-text-dark">
                        {order.customerName}
                      </td>
                      <td className="px-6 py-4 text-text-muted">
                        {order.items?.length || 0}
                      </td>
                      <td className="px-6 py-4 font-bold text-text-dark">
                        Rs. {Number(order.total).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-10 text-center text-text-muted"
                    >
                      No recent orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="grid gap-5">
          <div className="card-soft p-6">
            <h2 className="text-2xl font-bold text-text-dark">
              Admin Actions
            </h2>

            <div className="mt-5 grid gap-3">
              <Link to="/admin/products/add" className="btn-primary w-full">
                Add New Product
              </Link>

              <Link to="/admin/products" className="btn-outline w-full">
                Manage Products
              </Link>

              <Link to="/admin/orders" className="btn-outline w-full">
                View Orders
              </Link>

              <Link to="/admin/messages" className="btn-outline w-full">
                View Messages
              </Link>
            </div>
          </div>

          <div className="card-soft bg-muted-surface p-6">
            <h2 className="text-2xl font-bold text-text-dark">
              Admin Should Track
            </h2>

            <ul className="mt-4 grid gap-3 text-sm font-semibold text-text-muted">
              <li>New product stock and availability</li>
              <li>Pending customer orders</li>
              <li>Customer contact messages</li>
              <li>Low-stock products</li>
              <li>Categories and subcategories</li>
              <li>Total revenue and delivered orders</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}