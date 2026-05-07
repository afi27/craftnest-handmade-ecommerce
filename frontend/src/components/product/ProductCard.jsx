import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="card-soft group overflow-hidden">
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-muted-surface">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          {product.category?.name && (
            <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-bold text-primary">
              {product.category.name}
            </span>
          )}

          {product.subcategory?.name && (
            <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-text-dark">
              {product.subcategory.name}
            </span>
          )}
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="line-clamp-1 text-xl font-bold text-text-dark transition group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 min-h-[52px] text-sm leading-6 text-text-muted">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Price
            </p>
            <p className="text-xl font-extrabold text-primary">
              Rs. {Number(product.price).toLocaleString()}
            </p>
          </div>

          <Link to={`/products/${product.id}`} className="btn-primary px-5 py-2.5">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}