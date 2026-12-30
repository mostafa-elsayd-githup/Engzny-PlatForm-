import {
  CalendarDays,
  Clock,
  MapPin,
} from "lucide-react";
import type { CompletedOrderRow } from "../../../Types/Worker";
import { date, formatTime } from "../../../utils/format";
import { FormatPrice } from "../../../utils/FormatPrice";

function ProfitsTable({
  orderNum,
  notes,
  address,
  price,
  completed_at,
}: CompletedOrderRow) {
  return (
    
    <tbody className="divide-y divide-(--border-color)/60">
      <tr className="group transition-colors hover:bg-(--BrandEmerald-Color)/5">
        <td className="px-5 py-4 whitespace-nowrap">- {orderNum}</td>
        <td className="px-5 py-4">
          <p
            title={notes}
            className="line-clamp-2 max-w-64 leading-6 font-semibold text-(--text-primary)"
          >
            {notes}
          </p>
        </td>

        <td className="px-5 py-4">
          <div className="flex items-center gap-2 text-xs">
            <MapPin
              size={14}
              className="shrink-0 text-(--BrandEmerald-Color)"
            />
            <span title={address} className="line-clamp-2 max-w-56 leading-5">
              {address}
            </span>
          </div>
        </td>

        <td className="px-5 py-4 font-extrabold whitespace-nowrap text-(--BrandEmerald-Color)">
          {FormatPrice(Number(price))}
        </td>

        <td className="px-5 py-4 whitespace-nowrap">
          <p className="flex items-center gap-1 text-xs font-medium text-(--text-primary)">
            <CalendarDays size={14} className="shrink-0 text-(--BrandEmerald-Color)" />
            {date(completed_at)}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm">
            <Clock size={12} className="shrink-0 text-(--BrandEmerald-Color)" />
            {formatTime(completed_at)}
          </p>
        </td>
      </tr>
    </tbody>
  );
}

export default ProfitsTable;
