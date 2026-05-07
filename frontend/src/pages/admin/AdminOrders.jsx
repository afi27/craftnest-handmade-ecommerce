import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "../../api/orderApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const statusOptions = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while fetching orders."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      setActionLoadingId(orderId);
      setError("");
      setSuccessMessage("");

      const response = await updateOrderStatus(orderId, status);

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? response.data : order
        )
      );

      setSuccessMessage(`Order #${orderId} status updated successfully.`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update order status. Please try again."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isLoading) {
    return <Loader text="Loading orders..." />;
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Order Management
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
          Customer Orders
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-text-muted">
          View customer orders, ordered products, delivery details, payment
          method, and update order status.
        </p>
      </div>

      {successMessage && (
        <div className="mb-5 rounded-2xl border border-success bg-green-50 p-4 text-sm font-semibold text-success">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <EmptyState
          title="No orders found"
          message="Customer orders will appear here after checkout."
        />
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <article key={order.id} className="card-soft overflow-hidden">
              <div className="grid gap-5 border-b border-border-soft bg-muted-surface p-5 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                    Order #{order.id}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-text-dark">
                    {order.customerName}
                  </h2>

                  <div className="mt-3 grid gap-1 text-sm font-medium text-text-muted md:grid-cols-2">
                    <p>Email: {order.email}</p>
                    <p>Phone: {order.phone}</p>
                    <p>City: {order.city}</p>
                    <p>Payment: {order.paymentMethod}</p>
                  </div>

                  <p className="mt-3 text-sm font-medium text-text-muted">
                    Address: {order.address}
                  </p>

                  {order.notes && (
                    <p className="mt-2 text-sm font-medium text-text-muted">
                      Notes: {order.notes}
                    </p>
                  )}
                </div>

                <div className="min-w-[220px]">
                  <label className="mb-2 block text-sm font-bold text-text-dark">
                    Order Status
                  </label>

                  <select
                    value={order.status}
                    disabled={actionLoadingId === order.id}
                    onChange={(event) =>
                      handleStatusChange(order.id, event.target.value)
                    }
                    className="input-field"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  <p className="mt-3 text-xl font-extrabold text-primary">
                    Rs. {Number(order.total).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <h3 className="mb-4 text-lg font-bold text-text-dark">
                  Ordered Items
                </h3>

                <div className="grid gap-4">
                  {order.items?.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-4 rounded-3xl border border-border-soft p-4 md:grid-cols-[80px_1fr_auto]"
                    >
                      <img
                        src={item.product?.image}
                        alt={item.product?.name}
                        className="h-20 w-20 rounded-2xl object-cover"
                      />

                      <div>
                        <p className="font-bold text-text-dark">
                          {item.product?.name || "Deleted product"}
                        </p>

                        <p className="mt-1 text-sm text-text-muted">
                          Quantity: {item.quantity} × Rs.{" "}
                          {Number(item.price).toLocaleString()}
                        </p>
                      </div>

                      <p className="font-extrabold text-primary">
                        Rs.{" "}
                        {(Number(item.price) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-2 rounded-3xl bg-muted-surface p-5 text-sm font-semibold text-text-muted md:max-w-md">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {Number(order.subtotal).toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>
                      Rs. {Number(order.deliveryFee).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-border-soft pt-3 text-lg font-extrabold text-text-dark">
                    <span>Total</span>
                    <span className="text-primary">
                      Rs. {Number(order.total).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}