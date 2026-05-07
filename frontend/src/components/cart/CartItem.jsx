import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="card-soft grid gap-5 p-4 md:grid-cols-[130px_1fr_auto] md:items-center">
      <Link to={`/products/${item.id}`} className="block overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.name}
          className="h-32 w-full object-cover md:h-28"
        />
      </Link>

      <div>
        <div className="mb-2 flex flex-wrap gap-2">
          {item.category?.name && (
            <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
              {item.category.name}
            </span>
          )}

          {item.subcategory?.name && (
            <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-text-dark">
              {item.subcategory.name}
            </span>
          )}
        </div>

        <Link to={`/products/${item.id}`}>
          <h3 className="text-xl font-bold text-text-dark hover:text-primary">
            {item.name}
          </h3>
        </Link>

        <p className="mt-2 font-bold text-primary">
          Rs. {Number(item.price).toLocaleString()}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 md:justify-end">
        <div className="flex items-center overflow-hidden rounded-full border border-border-soft bg-white">
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            className="px-4 py-2 text-lg font-bold text-primary"
          >
            -
          </button>

          <span className="min-w-10 text-center font-bold">{item.quantity}</span>

          <button
            type="button"
            onClick={() => increaseQuantity(item.id)}
            className="px-4 py-2 text-lg font-bold text-primary"
          >
            +
          </button>
        </div>

        <div className="min-w-[120px]">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Total
          </p>
          <p className="font-extrabold text-text-dark">
            Rs. {(Number(item.price) * item.quantity).toLocaleString()}
          </p>
        </div>

        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          className="rounded-full border border-danger px-4 py-2 text-sm font-bold text-danger transition hover:bg-danger hover:text-white"
        >
          Remove
        </button>
      </div>
    </div>
  );
}