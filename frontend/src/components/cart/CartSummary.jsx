import { Link } from "react-router-dom";

export default function CartSummary({ subtotal, deliveryFee = 200 }) {
  const total = subtotal + deliveryFee;

  return (
    <aside className="card-soft p-6">
      <h2 className="text-2xl font-bold text-text-dark">Order Summary</h2>

      <div className="mt-6 grid gap-4">
        <div className="flex items-center justify-between border-b border-border-soft pb-3">
          <span className="font-medium text-text-muted">Subtotal</span>
          <span className="font-bold text-text-dark">
            Rs. {subtotal.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-border-soft pb-3">
          <span className="font-medium text-text-muted">Delivery Fee</span>
          <span className="font-bold text-text-dark">
            Rs. {deliveryFee.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-extrabold text-text-dark">Total</span>
          <span className="text-2xl font-extrabold text-primary">
            Rs. {total.toLocaleString()}
          </span>
        </div>
      </div>

      <Link to="/checkout" className="btn-primary mt-6 w-full">
        Proceed to Checkout
      </Link>

      <Link to="/products" className="btn-outline mt-3 w-full">
        Continue Shopping
      </Link>
    </aside>
  );
}