export default function StatCard({ title, value, helper }) {
  return (
    <article className="card-soft p-6">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-text-muted">
        {title}
      </p>

      <h2 className="mt-4 text-4xl font-extrabold text-primary">{value}</h2>

      {helper && <p className="mt-3 text-sm font-semibold text-text-muted">{helper}</p>}
    </article>
  );
}