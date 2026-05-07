import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../../api/productApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ProductGrid from "../../components/product/ProductGrid";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const isWishlisted = product ? isInWishlist(product.id) : false;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await getProductById(id);

        setProduct(response.data.product);
        setRelatedProducts(response.data.relatedProducts || []);
        setQuantity(1);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong while fetching product details."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleIncrease = () => {
    if (product?.stock && quantity >= product.stock) return;
    setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
  };

  const handleWishlist = () => {
    if (!product) return;

    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  if (isLoading) {
    return <Loader text="Loading product details..." />;
  }

  if (error || !product) {
    return (
      <main className="container-custom py-16">
        <EmptyState
          title="Product not found"
          message={error || "The product you are looking for is not available."}
          buttonText="Back to Products"
          buttonLink="/products"
        />
      </main>
    );
  }

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <Link
          to="/products"
          className="mb-8 inline-flex text-sm font-bold text-primary"
        >
          Back to Products
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="card-soft overflow-hidden p-3">
            <img
              src={product.image}
              alt={product.name}
              className="h-[420px] w-full rounded-[20px] object-cover md:h-[560px]"
            />
          </div>

          <div className="self-center">
            <div className="mb-4 flex flex-wrap gap-2">
              {product.category?.name && (
                <span className="rounded-full bg-muted-surface px-4 py-1.5 text-xs font-bold text-primary">
                  {product.category.name}
                </span>
              )}

              {product.subcategory?.name && (
                <span className="rounded-full bg-accent/20 px-4 py-1.5 text-xs font-bold text-text-dark">
                  {product.subcategory.name}
                </span>
              )}
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-text-dark md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-3xl font-extrabold text-primary">
              Rs. {Number(product.price).toLocaleString()}
            </p>

            <p className="mt-6 max-w-xl leading-8 text-text-muted">
              {product.description}
            </p>

            <div className="mt-6 rounded-2xl border border-border-soft bg-muted-surface p-4">
              <p className="font-bold text-text-dark">
                Stock:{" "}
                <span className={product.stock > 0 ? "text-success" : "text-danger"}>
                  {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center overflow-hidden rounded-full border border-border-soft bg-white">
                <button
                  type="button"
                  onClick={handleDecrease}
                  className="px-5 py-3 text-lg font-bold text-primary"
                >
                  -
                </button>

                <span className="min-w-12 text-center font-bold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={handleIncrease}
                  className="px-5 py-3 text-lg font-bold text-primary"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                className="btn-outline"
              >
                {isWishlisted ? "Remove Wishlist" : "Add Wishlist"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-3xl font-bold text-text-dark">
            Related Products
          </h2>

          <ProductGrid products={relatedProducts} />
        </div>
      </section>
    </main>
  );
}