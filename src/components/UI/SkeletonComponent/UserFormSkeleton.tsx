function SkeletonField({ wide = false }: { wide?: boolean }) {
  return (
    <div className={wide ? "col-span-full space-y-2" : "space-y-2"}>
      <div className="h-3.5 w-28 rounded-md bg-(--card-surface)" />
      <div
        className={`w-full rounded-xl border border-(--border-color)/60 bg-(--card-surface)/70 ${
          wide ? "h-24" : "h-11"
        }`}
      />
    </div>
  );
}

export function UserFormSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="جاري تحميل بيانات العميل"
      className="my-4 animate-pulse space-y-4"
    >
      <section className="rounded-2xl border border-(--border-color) bg-(--bg-canvas) p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_220px]">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SkeletonField />
            <SkeletonField />
            <SkeletonField />
          </div>
        </div>
      </section>
      <section className="rounded-2xl border border-(--border-color) bg-(--bg-canvas) p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_220px]">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SkeletonField />
            <SkeletonField />
            <SkeletonField wide />
          </div>
          <div className="space-y-2.5 text-end">
            <div className="ms-auto h-4 w-36 rounded-md bg-(--card-surface)" />
            <div className="ms-auto h-3 w-48 rounded-md bg-(--card-surface)/80" />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap justify-end gap-3">
        <div className="h-11 w-36 rounded-xl bg-(--BrandEmerald-Color)/40" />
        <div className="h-11 w-36 rounded-xl bg-(--card-surface)" />
      </div>
    </div>
  );
}
