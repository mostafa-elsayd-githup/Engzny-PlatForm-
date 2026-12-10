export function ServiceCardSkeleton({ count = 4 }: { count: number }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-(--bg-canvas) border border-(--border-color) rounded-2xl p-6 flex flex-col justify-between shadow-lg animate-pulse"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-end gap-2">
              <div className="h-9 w-9 rounded-xl bg-(--card-surface)" />
              <div className="h-6 w-16 rounded-md bg-(--card-surface)" />
            </div>
            <div className="h-4 w-3/4 rounded bg-(--card-surface)" />
          </div>

          <hr className="text-(--border-color) my-3" />

          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded bg-(--card-surface)" />
            <div className="h-4 w-12 rounded bg-(--card-surface)" />
          </div>
        </div>
      ))}
    </section>
  );
}
