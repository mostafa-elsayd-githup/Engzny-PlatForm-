function InfoRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-(--border-color)/60 py-3.5 last:border-b-0">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-3 w-28 animate-pulse rounded bg-(--bg-canvas)" />
        <div className="h-4 w-36 animate-pulse rounded bg-(--bg-canvas)" />
      </div>
      <div className="h-9 w-9 shrink-0 animate-pulse rounded-full border border-(--BrandEmerald-Color)/20 bg-(--bg-canvas)" />
    </div>
  );
}

function CardSkeleton({
  titleWidth,
  rows,
}: {
  titleWidth: string;
  rows: number;
}) {
  return (
    <section className="rounded-3xl border border-(--border-color) bg-(--card-surface) p-5">
      <div className="mb-3 border-b border-(--border-color)/60 pb-3">
        <div
          className={`h-5 ${titleWidth} animate-pulse rounded bg-(--bg-canvas)`}
        />
      </div>
      <div>
        {Array.from({ length: rows }).map((_, idx) => (
          <InfoRowSkeleton key={idx} />
        ))}
      </div>
    </section>
  );
}
export function ProfileSideBarSkeleton() {
  return (
    <div
      className="flex items-center justify-between gap-3"
      aria-busy="true"
      aria-label="جاري تحميل بيانات المستخدم"
    >
      <div className="relative h-10 w-10 shrink-0 animate-pulse rounded-full bg-(--BrandEmerald-Color)/20">
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-full border-2 border-(--bg-canvas) bg-(--bg-canvas)" />
      </div>
      <div className="h-4 w-4 shrink-0 animate-pulse rounded bg-(--bg-canvas)" />

      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <div className="h-4 w-24 animate-pulse rounded-md bg-(--card-surface)" />
        <div className="h-4 w-12 animate-pulse rounded-2xl bg-(--card-surface)" />
      </div>
    </div>
  );
}
export function ProfilePageSkeleton() {
  return (
    <div
      className="my-4 space-y-4 text-start"
      aria-busy="true"
      aria-label="جاري تحميل الملف الشخصي"
    >
      <header className="overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-surface)">
        <div className="h-28 animate-pulse bg-linear-to-l from-(--BrandEmerald-Color)/25 via-(--BrandEmerald-Color)/10 to-transparent" />

        <div className="flex flex-col items-center gap-4 px-6 pb-6 sm:flex-row sm:items-end">
          <div className="relative -mt-12 h-24 w-24 shrink-0 animate-pulse rounded-full border-4 border-(--card-surface) bg-(--bg-canvas) ring-1 ring-(--BrandEmerald-Color)/30" />

          <div className="flex w-full min-w-0 flex-1 flex-col items-center gap-2 sm:items-start">
            <div className="h-7 w-44 animate-pulse rounded-md bg-(--bg-canvas)" />
            <div className="h-4 w-28 animate-pulse rounded-md bg-(--bg-canvas)" />
          </div>

          <div className="h-10.5 w-full shrink-0 animate-pulse rounded-full border border-(--BrandEmerald-Color)/20 bg-(--bg-canvas) sm:w-36" />
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <CardSkeleton titleWidth="w-28" rows={2} />
        <CardSkeleton titleWidth="w-40" rows={3} />
      </div>
    </div>
  );
}
