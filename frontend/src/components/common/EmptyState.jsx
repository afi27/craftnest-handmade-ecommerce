import { Link } from "react-router-dom";

export default function EmptyState({
  title = "No data found",
  message = "There is nothing to show right now.",
  buttonText,
  buttonLink,
}) {
  return (
    <div className="card-soft mx-auto max-w-xl p-10 text-center">
      <h2 className="text-3xl font-bold text-text-dark">{title}</h2>
      <p className="mt-3 leading-7 text-text-muted">{message}</p>

      {buttonText && buttonLink && (
        <Link to={buttonLink} className="btn-primary mt-6">
          {buttonText}
        </Link>
      )}
    </div>
  );
}