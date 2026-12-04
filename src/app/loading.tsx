export default function Loading() {
  return (
    <div className="page-shell py-24" role="status">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Chargement</p>
      <div className="mt-4 h-px overflow-hidden bg-line">
        <div className="load-bar h-full w-1/3 bg-navy" />
      </div>
    </div>
  );
}
