import { SearchX } from "lucide-react";
import type { EmptyStateProps } from "../../../Types/EmptyStateType";

function EmptyState({
  title = "لا توجد نتائج مطابقة",
  description = "جرّب تعديل كلمات البحث أو تغيير الفلتر المحدد للوصول للنتائج المطلوبة.",
  icon,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`w-full rounded-2xl border border-(--border-color) bg-(--card-surface) px-6 py-12 text-center flex flex-col items-center justify-center gap-4 transition-all duration-200 ${className}`}
    >
      <div className="relative w-16 h-16 rounded-full bg-(--BrandEmerald-Color)/10 border border-(--border-color) text-(--BrandEmerald-Color) flex items-center justify-center">
        {icon ?? <SearchX size={26} strokeWidth={2} />}
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-(--text-primary)">
          {title}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-(--text-muted)">
          {description}
        </p>
      </div>
    </div>
  );
}

export default EmptyState;
