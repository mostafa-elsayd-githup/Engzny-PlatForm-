import {
  CalendarDays,
  Clock,
  Home,
  LoaderCircle,
  MapPin,
  Phone,
  Wallet,
  Wrench,
} from "lucide-react";
import type { WorkerOrderCardProps } from "../../../Types/Worker";
import { date, formatTime } from "../../../utils/format";
import { FormatPrice } from "../../../utils/FormatPrice";

function TaskCard({
  id,
  address,
  category,
  creatTime,
  notes,
  price,
  visitSlot,
  onCancel,
  onAccept,
  cancelLoader,
  complitedLoader,
  phone,
}: WorkerOrderCardProps) {
  
  return (
    <article className="relative group flex w-full max-w-md flex-col overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-surface) text-start transition duration-300 hover:border-(--BrandEmerald-Color)/20 hover:shadow-(--shadow)">
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-(--BrandEmerald-Color)/12 text-(--BrandEmerald-Color)">
            <Wrench size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-(--text-muted)">تصنيف الخدمة</p>
            <p className="truncate text-sm font-bold text-(--text-primary)">
              {category}
            </p>
          </div>
        </div>
        <span className="absolute -left-2 inline-flex shrink-0 items-center rounded-r-full border border-(--iconList-color)/35 bg-(--iconList-color)/15 px-3 py-1 text-[11px] font-semibold text-(--iconList-color)">
          جارى التنفيذ
        </span>
      </div>
      <p className="mt-3 line-clamp-2 px-4 text-sm leading-6 font-bold text-(--text-primary)">
        {notes}
      </p>
      <div className="space-y-2.5 px-4 pt-3 pb-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-(--BrandEmerald-Color)/25 bg-linear-to-l from-(--Brand-Emerald-Dark)/30 to-transparent px-3 py-2 text-xs">
          <Home size={15} className="shrink-0 text-(--BrandEmerald-Color)" />
          <span className="text-(--text-muted)">موعد الزيارة:</span>
          <span className="font-semibold text-(--text-primary)">
            {visitSlot}
          </span>
        </div>

        <div className="divide-y divide-(--border-color)/60 rounded-xl bg-(--bg-canvas) px-3 text-xs">
          <div className="flex items-center gap-2.5 py-2">
            <MapPin
              size={14}
              className="shrink-0 text-(--BrandEmerald-Color)"
            />
            <span className="text-(--text-primary)">{address} </span>
          </div>
          <div className="flex items-center gap-2.5 py-2">
            <Phone size={14} className="shrink-0 text-(--BrandEmerald-Color)" />
            <a
              href={`https://wa.me/2${phone}`}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-semibold tracking-wider text-(--text-primary) hover:underline"
            >
              {phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-(--text-muted)">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={13} />
            {date(creatTime)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {formatTime(creatTime)}{" "}
          </span>
        </div>
      </div>
      <footer className="flex items-center justify-between gap-3 border-t border-(--border-color) bg-(--bg-canvas)/60 px-4 py-3">
        <div className="shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-(--text-muted)">
            <Wallet size={13} />
            <span>التكلفة المعتمدة</span>
          </div>
          <p className="text-lg font-extrabold whitespace-nowrap text-(--BrandEmerald-Color)">
            {FormatPrice(Number(price))}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAccept?.(id)}
            aria-label="تأكيد إتمام المهمة"
            title="تأكيد إتمام المهمة"
            className="inline-flex text-xs w-20 h-8 cursor-pointer items-center justify-center rounded-2xl bg-(--BrandEmerald-Color)/15 text-(--BrandEmerald-Color) transition hover:bg-(--BrandEmerald-Color) hover:text-white active:scale-95"
          >
            {complitedLoader ? (
              <LoaderCircle size={20} className="animate-spin" />
            ) : (
              "تمت المهمه"
            )}
          </button>
          <button
            type="button"
            disabled={cancelLoader}
            onClick={() => onCancel?.(id)}
            aria-label="إلغاء المهمة"
            title="إلغاء المهمة"
            className="inline-flex text-xs  w-15 h-8 cursor-pointer items-center justify-center rounded-2xl bg-(--error-color)/15 text-(--error-color) transition hover:bg-(--error-color) hover:text-white active:scale-95"
          >
            {cancelLoader ? (
              <LoaderCircle size={20} className="animate-spin" />
            ) : (
              "الغاء"
            )}
          </button>
        </div>
      </footer>
    </article>
  );
}

export default TaskCard;
