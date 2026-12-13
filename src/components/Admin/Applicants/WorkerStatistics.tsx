import { CheckCircle2, Clock, UserCheck } from "lucide-react";
import { useGetApplication } from "../../../Hooks/admin/useApplicants/useGetApplication";
import { is_active } from "../../../utils/format";

function WorkerStatistics() {
  const { data } = useGetApplication();
  const { notActiveAcount, activeAcount } = is_active(data ?? []);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="rounded-2xl p-5 border border-(--border-color) bg-(--card-surface) flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-xs text-(--text-muted)">إجمالي المتقدمين</span>
          <p className="text-2xl font-bold text-(--text-primary)">
            {data?.length ?? 0}
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-(--border-color) text-(--iconList-color)">
          <UserCheck size={22} />
        </div>
      </div>

      <div className="rounded-2xl p-5 border border-(--border-color) bg-(--card-surface) flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-xs text-(--text-muted)">بانتظار التفعيل</span>
          <p className="text-2xl font-bold text-(--iconRate-color)">
            {notActiveAcount?.length ?? 0}
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl text-(--iconRate-color) flex items-center justify-center bg-(--iconRate-color)/10 border border-(--iconRate-color)/10">
          <Clock size={22} />
        </div>
      </div>

      <div className="rounded-2xl p-5 border border-(--border-color) bg-(--card-surface) flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-xs text-(--text-muted)">حسابات مفعّلة</span>
          <p className="text-2xl font-bold text-(--BrandEmerald-Color)">
            {activeAcount?.length ?? 0}
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-(--BrandEmerald-Color)/10 border border-(--border-color)/30 text-(--BrandEmerald-Color)">
          <CheckCircle2 size={22} />
        </div>
      </div>
    </div>
  );
}

export default WorkerStatistics;
