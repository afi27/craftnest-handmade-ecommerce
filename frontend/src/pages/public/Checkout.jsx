import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createOrder } from "../../api/orderApi";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";

const initialForm = {
  customerName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, clearCart } = useCart();

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const deliveryFee = 200;
  const total = cartSubtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <main className="container-custom py-16">
        <EmptyState
          title="No items for checkout"
          message="Your cart is empty. Please add products before checkout."
          buttonText="Explore Products"
          buttonLink="/products"
        />
      </main>
    );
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

      const orderPayload = {
        ...formData,
        paymentMethod: "Cash on Delivery",
        deliveryFee,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await createOrder(orderPayload);

      clearCart();

      navigate("/order-success", {
        state: {
          order: response.data,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while placing your order."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Checkout
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
            Complete Your Order
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <form onSubmit={handleSubmit} className="card-soft p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-dark">
              Customer Information
            </h2>

            {error && (
              <div className="mt-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
                {error}
              </div>
            )}

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Full Name
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Enter your name"
                />
              </div>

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
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="03001234567"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Gujrat"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="input-field resize-none"
                  placeholder="House number, street, area..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Order Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  className="input-field resize-none"
                  placeholder="Any special instruction?"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <aside className="card-soft h-fit p-6">
            <h2 className="text-2xl font-bold text-text-dark">Your Order</h2>

            <div className="mt-6 grid gap-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-border-soft pb-3"
                >
                  <div>
                    <p className="font-bold text-text-dark">{item.name}</p>
                    <p className="text-sm text-text-muted">
                      Qty: {item.quantity} × Rs.{" "}
                      {Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <p className="font-bold text-primary">
                    Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span>Rs. {cartSubtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-text-muted">
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee.toLocaleString()}</span>
              </div>

              <div className="flex justify-between border-t border-border-soft pt-4 text-xl font-extrabold text-text-dark">
                <span>Total</span>
                <span className="text-primary">Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <p className="mt-5 rounded-2xl bg-muted-surface p-4 text-sm font-semibold text-text-muted">
              Payment Method: Cash on Delivery
            </p>

            <Link to="/cart" className="btn-outline mt-4 w-full">
              Back to Cart
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}