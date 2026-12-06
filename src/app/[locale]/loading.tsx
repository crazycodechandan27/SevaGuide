export default function Loading() {
  return (
    <div className="min-h-[60vh] bg-[#f8fafc] dark:bg-[#070f1e] animate-pulse">
      <div className="h-1 bg-teal-600/80 w-full" />
      <div className="container-main py-10 space-y-6">
        <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        <div className="h-4 w-96 max-w-full bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-48 bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-3"
            >
              <div className="h-5 w-28 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded" />
              <div className="h-4 w-2/3 bg-slate-100 dark:bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
