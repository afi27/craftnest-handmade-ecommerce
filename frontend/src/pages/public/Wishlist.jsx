import { Link } from "react-router-dom";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <main className="container-custom py-16">
        <EmptyState
          title="Your wishlist is empty"
          message="Save your favorite handmade items here and buy them later."
          buttonText="Explore Products"
          buttonLink="/products"
        />
      </main>
    );
  }

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Wishlist
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
            Saved Handmade Items
          </h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistItems.map((product) => (
            <article key={product.id} className="card-soft overflow-hidden">
              <Link to={`/products/${product.id}`}>
                <div className="aspect-[4/3] overflow-hidden bg-muted-surface">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>

              <div className="p-5">
                <h3 className="text-xl font-bold text-text-dark">
                  {product.name}
                </h3>

                <p className="mt-2 line-clamp-2 min-h-[52px] text-sm leading-6 text-text-muted">
                  {product.description}
                </p>

                <p className="mt-4 text-xl font-extrabold text-primary">
                  Rs. {Number(product.price).toLocaleString()}
                </p>

                <div className="mt-5 grid gap-3">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product)}
                    className="btn-primary"
                  >
                    Move to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    className="btn-outline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}