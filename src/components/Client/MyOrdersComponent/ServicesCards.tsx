import {
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  Wallet,
  Wrench,
  Home,
} from "lucide-react";
import { FormatPrice } from "../../../utils/FormatPrice";
import { date, formatTime } from "../../../utils/format";
import { getStatusLabel } from "../../../utils/filterStatus";
import type { ClientOrderCardProps, OrderStatus } from "../../../Types/cliient/orderFormInterFace";
import DeleteBtton from "./DeleteBotton";



function ClientOrderCard({
  id,
  number,
  creatTime,
  status,
  category,
  notes,
  address,
  visitSlot,
  price,
  technician,
}: ClientOrderCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-surface) text-start transition duration-300 hover:-translate-y-1 hover:border-(--BrandEmerald-Color)/55 hover:shadow-(--shadow)">
      <div className="flex items-center justify-between border-b border-(--border-color)/70 bg-linear-to-l from-(--BrandEmerald-Color)/18 via-(--BrandEmerald-Color)/6 to-transparent px-5 py-2 transition-colors duration-300 group-hover:from-(--BrandEmerald-Color)/25">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-(--BrandEmerald-Color)/30 bg-(--BrandEmerald-Color)/15 text-(--BrandEmerald-Color)">
            <Wrench size={12} />
          </span>
          <span className="truncate text-xs font-semibold tracking-wide text-(--BrandEmerald-Color)">
            {category || "خدمة صيانة"}
          </span>
        </div>
        <span className="text-[10px] font-medium text-(--text-muted)">
          تصنيف الخدمة
        </span>
      </div>

      <header className="flex items-center justify-between gap-2 px-5 pt-4">
        <span className="text-sm font-bold tracking-wide text-(--text-primary)">
          طلب <span className="text-(--BrandEmerald-Color)">-{number}</span>
        </span>

        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-(--iconList-color)/30 bg-(--iconList-color)/10 px-3 py-1 text-[11px] font-semibold text-(--iconList-color)">
            <span className="h-1.5 w-1.5 rounded-full bg-(--iconList-color)" />
            {getStatusLabel(status as OrderStatus)}
          </span>

          {status === "pending" && <DeleteBtton itemId={id} />}
        </div>
      </header>

      <div className="flex-1 px-5 pt-3 pb-5">
        <h3 className="line-clamp-2 text-sm leading-7 font-bold text-(--text-primary)">
          {notes || "لا توجد ملاحظات"}
        </h3>

        <div className="mt-2.5 space-y-1.5 text-xs text-(--text-muted)">
          {address && (
            <p className="flex items-center gap-2 text-xs text-(--text-muted)">
              <MapPin
                size={13}
                className="shrink-0 text-(--BrandEmerald-Color)/80"
              />
              <span className="truncate" title={address}>
                {address}
              </span>
            </p>
          )}

          {visitSlot && (
            <p className="flex items-center gap-1.5 text-[11px] text-(--text-muted)">
              <Home
                size={14}
                className="shrink-0 text-(--BrandEmerald-Color)/80"
              />
              <span className="truncate">موعد الزيارة: {visitSlot}</span>
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays
                size={14}
                className="shrink-0 text-(--BrandEmerald-Color)/80"
              />
              {date(creatTime)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock
                size={14}
                className="shrink-0 text-(--BrandEmerald-Color)/80"
              />
              {formatTime(creatTime)}
            </span>
          </div>
        </div>
      </div>

      <div className="relative">
        <span className="absolute -inset-s-3 -top-3 h-6 w-6 rounded-full border border-(--border-color) bg-(--bg-canvas)" />
        <span className="absolute -inset-e-3 -top-3 h-6 w-6 rounded-full border border-(--border-color) bg-(--bg-canvas)" />
        <div className="mx-5 border-t border-dashed border-(--border-color)" />
      </div>

      <footer className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--BrandEmerald-Color)/30 bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
            <UserRound size={17} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-(--text-muted)">الفني المسؤول</p>
            <p className="truncate text-sm font-medium text-(--text-primary)">
              {technician || "لم يتم التعيين بعد"}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-end">
          <p className="flex items-center justify-end gap-1 text-[11px] text-(--text-muted)">
            <Wallet size={12} />
            التكلفة المعتمدة
          </p>
          <p className="text-lg font-bold text-(--BrandEmerald-Color)">
            {FormatPrice(Number(price))}
          </p>
        </div>
      </footer>
    </article>
  );
}

export default ClientOrderCard;
