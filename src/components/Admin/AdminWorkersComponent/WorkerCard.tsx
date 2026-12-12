import { Star } from "lucide-react";
import { useGetUser } from "../../../Hooks/admin/GetUsers/UseGetUser";
import type { workerType } from "../../../Types/admin/GetWorker";
import { CardSkeleton } from "../../UI/CardSkeleton";
import { useEffect } from "react";
import { statusStyles } from "../../../utils/Arrays/Worker/WorkerManage";

function WorkerCard() {
  const { data, isLoading } = useGetUser();
  useEffect(() => {
    console.log(data);
  });

  if (isLoading) {
    return <CardSkeleton count={5} />;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {data?.map((card: workerType) => (
        <div
          key={card.user_id}
          className="bg-(--card-surface) border border-(--border-color) hover:border-(--BrandEmerald-Color)/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-lg group"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-(--border-color) flex items-center justify-center text-lg font-bold text-(--BrandEmerald-Color) group-hover:scale-105 transition-transform">
              {card.fullName[0]}
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${card.is_available ? statusStyles.true.availableColor : statusStyles.false.availableColor}`}
            >
              {card.is_available
                ? statusStyles.true.availableState
                : statusStyles.false.availableState}
            </span>
          </div>
          <div className="text-right space-y-1.5 mb-6">
            <h3 className="text-sm sm:text-lg font-bold text-(--text-primary)">
              {card.fullName}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-(--BrandEmerald-Color)">
              {card.specialty}
            </p>
            <p className="text-xs text-(--text-muted)">تغطية: {card.city}</p>
          </div>
          <div className="pt-4 border-t border-(--border-color) flex items-center justify-between text-sm">
            <span className="text-(--text-praimary) text-xs font-medium">
              عملية مكتملة -{" "}
              <strong className="text-(--text-muted) font-semibold">
                ( {card.completedpProcess} ){" "}
              </strong>
            </span>

            <div className="flex items-center gap-1.5 font-bold text-(--text-muted)">
              <span>{card.rating}</span>
              <Star
                size={16}
                className="fill-(--iconRate-color) text-(--iconRate-color)"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default WorkerCard;
