import type { LucideIcon } from "lucide-react";

export function InfoRow({
  icon: Icon,
  label,
  value,
  ltr = false,
}: {
  icon: LucideIcon;
  label: string;
  value?: string;
  ltr?: boolean;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-(--border-color)/60 py-4 last:border-0">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--border-color) text-(--BrandEmerald-Color)">
        <Icon size={17} />
      </span>
      <div className="min-w-0">
        <dt className="text-[11px] text-(--text-muted)">{label}</dt>
        <dd
          className={`mt-1 text-sm font-medium wrap-break-word ${
            value ? "text-(--text-primary)" : "text-(--text-muted)/60"
          }`}
        >
          {value ? (
            <span dir={ltr ? "ltr" : undefined} className="inline-block">
              {value}
            </span>
          ) : (
            "لم تتم الإضافة"
          )}
        </dd>
      </div>
    </div>
  );
}

export function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-(--border-color) bg-(--card-surface) p-6">
      <h2 className="flex items-center gap-3 text-sm font-bold text-(--text-primary)">
        {title}
        <span className="h-px flex-1 bg-(--border-color)" />
      </h2>
      <dl className="mt-2">{children}</dl>
    </section>
  );
}
