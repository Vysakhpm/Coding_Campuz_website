export default function PageSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-5 w-32 rounded-lg bg-gray-200 animate-pulse" />
        <div className="mt-4 h-10 w-2/3 rounded-lg bg-gray-200 animate-pulse" />
        <div className="mt-3 h-4 w-1/2 rounded-lg bg-gray-200 animate-pulse" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={`skeleton-card-${index}`}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
              <div className="mt-4 h-6 w-2/3 rounded bg-gray-200 animate-pulse" />
              <div className="mt-3 h-3 w-full rounded bg-gray-200 animate-pulse" />
              <div className="mt-2 h-3 w-5/6 rounded bg-gray-200 animate-pulse" />
              <div className="mt-6 h-10 w-full rounded-lg bg-gray-200 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
