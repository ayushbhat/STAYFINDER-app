export default function PageLoader() {
  return (
    <div className="min-h-screen bg-slate-50 py-20 dark:bg-slate-950">
      <div className="page-shell">
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800"
              aria-hidden="true"
            >
              <div className="h-full w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent dark:via-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
