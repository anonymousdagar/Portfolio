export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink" role="status" aria-label="Loading page">
      <div className="text-center">
        <div className="route-loader__mark mx-auto">PD</div>
        <p className="mt-4 text-sm text-slate-400">Loading project</p>
      </div>
    </main>
  );
}
