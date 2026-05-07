import { Link } from "react-router-dom";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cartItems, cartSubtotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="container-custom py-16">
        <EmptyState
          title="Your cart is empty"
          message="You have not added any handmade product to your cart yet."
          buttonText="Explore Products"
          buttonLink="/products"
        />
      </main>
    );
  }

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Shopping Cart
            </p>
            <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
              Your Selected Items
            </h1>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="rounded-full border border-danger px-5 py-2.5 text-sm font-bold text-danger transition hover:bg-danger hover:text-white"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-5">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <Link to="/products" className="btn-outline w-fit">
              Add More Products
            </Link>
          </div>

          <CartSummary subtotal={cartSubtotal} />
        </div>
      </section>
    </main>
  );
}