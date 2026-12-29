import {
  CalendarDays,
  Check,
  Clock,
  Home,
  LoaderCircle,
  MapPin,
  Phone,
  Wallet,
  Wrench,
} from "lucide-react";
import { date, formatTime } from "../../../utils/format";
import { FormatPrice } from "../../../utils/FormatPrice";
import type { WorkerOrderCardProps } from "../../../Types/Worker";

function OrderCard({
  id,
  number,
  address,
  phone,
  visitSlot,
  creatTime,
  category,
  notes,
  price,
  onAccept,
  loader,
}: WorkerOrderCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-surface) text-start transition duration-300 hover:border-(--BrandEmerald-Color)/60 hover:shadow-(--shadow)">
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--BrandEmerald-Color)/12 text-(--BrandEmerald-Color) transition-colors duration-300 group-hover:bg-(--BrandEmerald-Color) group-hover:text-black">
            <Wrench size={19} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-(--text-muted)">تصنيف الخدمة</p>
            <p className="truncate text-sm font-bold text-(--text-primary)">
              {category}
            </p>
          </div>
        </div>
        <h3 className="shrink-0 rounded-full border border-(--BrandEmerald-Color)/30 bg-(--BrandEmerald-Color)/10 px-3 py-1 text-xs font-bold text-(--BrandEmerald-Color)">
          طلب - {number}
        </h3>
      </div>

      <p className="mt-4 line-clamp-2 min-h-14 px-5 text-base leading-7  text-(--text-primary)">
        {notes}
      </p>

      <div className="flex flex-1 flex-col gap-3 px-5 pt-3 pb-5">
        <div className="rounded-2xl border border-(--BrandEmerald-Color)/25 bg-linear-to-l from-(--Brand-Emerald-Dark)/30 to-transparent p-3.5">
          <div className="flex items-start gap-3">
            <Home
              size={17}
              className="mt-0.5 shrink-0 text-(--BrandEmerald-Color)"
            />
            <div className="min-w-0">
              <p className="text-[11px] text-(--text-muted)">موعد الزيارة</p>
              <p className="mt-0.5 text-xs font-semibold text-(--text-mute)">
                {visitSlot}
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-(--border-color)/60 rounded-2xl bg-(--bg-canvas) px-3.5 text-xs">
          <div className="flex items-start gap-3 py-3">
            <MapPin
              size={15}
              className="mt-0.5 shrink-0 text-(--BrandEmerald-Color)"
            />
            <span className="leading-5 text-(--text-primary)">{address}</span>
          </div>
          <div className="flex items-center gap-3 py-3">
            <Phone size={15} className="shrink-0 text-(--BrandEmerald-Color)" />
            <a
              href={`tel:${phone}`}
              dir="ltr"
              className="font-semibold tracking-wider text-(--text-primary) hover:text-(--BrandEmerald-Color)"
            >
              {phone}
            </a>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-4 text-[11px] text-(--text-muted)">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={13} />
            {date(creatTime)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {formatTime(creatTime)}
          </span>
        </div>
      </div>
      <footer className="flex items-center justify-between gap-4 border-t border-(--border-color) bg-(--bg-canvas)/60 px-5 py-4">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] text-(--text-muted)">
            <Wallet size={13} />
            <span>التكلفة المعتمدة</span>
          </div>
          <p className="mt-1 text-xl font-extrabold text-(--BrandEmerald-Color)">
            {FormatPrice(Number(price))}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAccept?.(id)}
          disabled={loader}
          className="inline-flex min-w-36 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-(--BrandEmerald-Color) px-5 py-3 text-xs font-bold text-(--text-Primary) transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loader ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <>
              <Check size={16} />
              قبول المهمة
            </>
          )}
        </button>
      </footer>
    </article>
  );
}

export default OrderCard;
