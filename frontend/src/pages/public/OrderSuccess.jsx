import { Link, useLocation } from "react-router-dom";

export default function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <main className="container-custom py-16">
      <div className="card-soft mx-auto max-w-2xl p-8 text-center md:p-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success text-3xl font-extrabold text-white">
          ✓
        </div>

        <h1 className="mt-6 text-4xl font-extrabold text-text-dark">
          Order Placed Successfully
        </h1>

        <p className="mt-4 leading-7 text-text-muted">
          Thank you for shopping with CraftNest. Your handmade order has been
          received and will be prepared carefully.
        </p>

        {order && (
          <div className="mt-8 rounded-3xl border border-border-soft bg-muted-surface p-5 text-left">
            <p className="font-bold text-text-dark">Order Summary</p>

            <div className="mt-4 grid gap-2 text-sm text-text-muted">
              <p>
                <span className="font-bold text-text-dark">Order ID:</span>{" "}
                #{order.id}
              </p>
              <p>
                <span className="font-bold text-text-dark">Customer:</span>{" "}
                {order.customerName}
              </p>
              <p>
                <span className="font-bold text-text-dark">Total:</span> Rs.{" "}
                {Number(order.total).toLocaleString()}
              </p>
              <p>
                <span className="font-bold text-text-dark">Status:</span>{" "}
                {order.status}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>

          <Link to="/products" className="btn-outline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}