export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-border-soft border-t-primary" />
        <p className="mt-4 font-semibold text-text-muted">{text}</p>
      </div>
    </div>
  );
}