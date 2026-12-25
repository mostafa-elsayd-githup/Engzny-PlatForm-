import {type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export const inputClass =
  "peer w-full rounded-2xl border border-transparent bg-(--bg-canvas) py-3 ps-11 pe-4 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/50 hover:border-(--border-color) focus:border-(--BrandEmerald-Color) focus:ring-4 focus:ring-(--BrandEmerald-Color)/15";
  export const EditMoodStyle = "border-1 border-(--BrandEmerald-Color)/20!"
export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-4 rounded-3xl border border-(--border-color) bg-(--card-surface) p-5 lg:grid-cols-[240px_1fr] lg:gap-8 lg:p-7">
      <div>
        <h2 className="text-sm font-bold text-(--text-primary)">{title}</h2>
        <p className="mt-1.5 text-xs leading-6 text-(--text-muted)">
          {description}
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </div>
  );
}

export function Field({
  id,
  label,
  icon: Icon,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-medium text-(--text-primary)"
      >
        {label}
      </label>
      <div className="relative">
        {children}
        <Icon
          size={17}
          className="pointer-events-none absolute inset-s-4 top-3.5 text-(--text-muted) transition-colors peer-focus:text-(--BrandEmerald-Color)"
        />
      </div>
    </div>
  );
}
