import { useMemo } from "react";
import {
  PlatformStatisticsList,
  type StatKey,
} from "../../../utils/Arrays/admin/PlateForm";
import { totaleRevenue } from "../../../utils/totale_Revenue";
import { useActiveUser } from "../../../Hooks/worker/WorkerStatistics/useActiveUser";
import { useAllPendingOrder } from "../../../Hooks/worker/WorkerStatistics/useAllPendingOrder";
import { LoaderCircle } from "lucide-react";
import { useAdminRevenue } from "../../../Hooks/admin/useTotalRevenue/useTotalRevenue";

function PlatformStatistics() {
  const { data: pendingOrders, isLoading: isPendingLoading } =
    useAllPendingOrder();
  const { data: extraStats, isLoading: isStatsLoading } = useActiveUser();
  const { data: TotalRevenue, isLoading: isRevenueLoading } = useAdminRevenue();

  const totalRevenueFormatted = useMemo(
    () => totaleRevenue(TotalRevenue ?? []),
    [TotalRevenue],
  );

  const valuesMap: Record<StatKey, string | number> = {
    pendingOrders: pendingOrders ?? 0,
    activeWorkers: extraStats ?? 0,
    revenue: totalRevenueFormatted,
    rating: 0, //  the rating  is 0  until i  add the resin to  client (here and worker)
  };

  const isLoading = isPendingLoading || isStatsLoading || isRevenueLoading;

  return (
    <section className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 xl:grid-cols-4">
      {PlatformStatisticsList.map((item) => (
        <div
          key={item.id}
          style={{ "--accent": `var(${item.color})` } as React.CSSProperties}
          className="group relative overflow-hidden rounded-2xl border border-(--border-color)/5 bg-(--card-surface) p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_35%,transparent)] hover:shadow-lg"
        >
          <span className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-(--accent) to-transparent opacity-60" />
          <span className="pointer-events-none absolute -inset-e-8 -top-10 h-28 w-28 rounded-full bg-(--accent) opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-20" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-2">
              <span className="truncate text-xs font-medium text-(--text-praimry)/60 md:text-sm">
                {item.mainTitle}
              </span>
              <h5
                aria-busy={isLoading}
                className="flex min-h-10 items-center text-(--accent) text-3xl font-bold tabular-nums md:text-4xl"
              >
                {isLoading ? (
                  <LoaderCircle
                    strokeWidth={4}
                    size={28}
                    className="animate-spin opacity-70"
                  />
                ) : (
                  valuesMap[item.key]
                )}
              </h5>
            </div>

            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-(${item.color})/30 bg-(${item.color})/10 text-(${item.color}) transition-transform duration-300 group-hover:scale-105`}
            >
              <item.icon size={22} />
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}

export default PlatformStatistics;
