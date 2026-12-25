import { Cog } from "lucide-react";
import { useService } from "../../../Hooks/admin/useAddService/useService";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";
import { FormatPrice } from "../../../utils/FormatPrice";
import { CardSkeleton } from "../../UI/SkeletonComponent/CardSkeleton";
import EditBtn from "./addNewService/EditBtn";
import DeleteBtn from "./addNewService/DeleteBtn";
import EmptyState from "../../UI/SkeletonComponent/EmptyState";

function ServicesCards() {
  const { data, isLoading } = useService();
  if (isLoading) return <CardSkeleton count={5} />;
  if (!data || data.length === 0)
    return (
      <EmptyState
        title="لا يوجد خدمات مسجلون حالياً"
        description="ستظهر الخدمات هنا بمجرد إضافتها إلى النظام"
      />
    );
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
      {data &&
        data.map((item: ServiceItem) => (
          <div
            key={item.id}
            className="bg-(--bg-canvas) border border-(--border-color) hover:border-(--BrandEmerald-Color)/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
          >
            <div className="flex flex-col text-start gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="bg-(--Brand-Emerald-Dark)/40 text-(--BrandEmerald-Color) p-2.5 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Cog size={18} />
                  </span>
                  {item.category && (
                    <span className="text-[11px] font-medium text-(--text-muted) bg-(--card-surface) border border-(--border-color)/70 px-2.5 py-1 rounded-full truncate">
                      {item.category}
                    </span>
                  )}
                </div>
                <span className="flex items-center gap-4">
                  <EditBtn itemId={item.id} />
                  <DeleteBtn itemId={item.id} />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                {item.title && (
                  <h3 className="text-sm font-bold text-(--text-primary) line-clamp-1 group-hover:text-(--BrandEmerald-Color) transition-colors">
                    {item.title}
                  </h3>
                )}
                {item.short_description && (
                  <p className="text-xs text-(--text-primary)/85 line-clamp-2 leading-relaxed">
                    {item.short_description}
                  </p>
                )}
              </div>
              {item.about_service && (
                <p className="bg-(--card-surface)/80 border border-(--border-color)/60 text-(--text-muted) text-xs p-2.5 rounded-xl line-clamp-2 leading-relaxed">
                  {item.about_service}
                </p>
              )}
            </div>

            <div>
              <hr className="border-(--border-color) my-3.5" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-(--text-muted)">
                  السعر الأساسي
                </span>
                <span className="text-sm font-bold text-(--BrandEmerald-Color) tabular-nums bg-(--Brand-Emerald-Dark)/40 px-2.5 py-1 rounded-lg">
                  {FormatPrice(Number(item.price))}
                </span>
              </div>
            </div>
          </div>
        ))}
    </section>
  );
}

export default ServicesCards;
