import { Star } from "lucide-react";
import { useGetUser } from "../../../Hooks/admin/GetUsers/UseGetUser";
import { statusStyles } from "../../../utils/Arrays/Worker/WorkerManage";
import EmptyState from "../../UI/SkeletonComponent/EmptyState";
import TableSkeleton from "../../UI/SkeletonComponent/TableSkeleton";

function WorkerTable() {
  const { data, isLoading } = useGetUser();
  if (isLoading) {
    return <TableSkeleton count={10} />;
  }
  if (!data || data.length === 0)
    return (
      <EmptyState
        title="لا يوجد فنيون مسجلون حالياً"
        description="ستظهر حسابات الفنيين هنا بمجرد إضافتهم إلى النظام"
      />
    );
  return (
    <div className="bg-(--card-surface) border border-(--border-color) rounded-2xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-(--border-color) bg-white/5 text-xs font-semibold text-(--text-muted)">
              <th className="py-3.5 px-4">الفني</th>
              <th className="py-3.5 px-4">التخصص</th>
              <th className="py-3.5 px-4">التغطية</th>
              <th className="py-3.5 px-4">الحالة</th>
              <th className="py-3.5 px-4">العمليات المكتملة</th>
              <th className="py-3.5 px-4">التقييم</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--border-color) text-sm">
            {data.map((worker) => (
              <tr
                key={worker.user_id}
                className="hover:bg-white/3 transition-colors"
              >
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-(--border-color) flex items-center justify-center font-bold text-(--BrandEmerald-Color)">
                      {worker.fullName[0]}
                    </div>
                    <span className="font-bold text-(--text-primary) whitespace-nowrap">
                      {worker.fullName}
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-4 font-medium text-(--BrandEmerald-Color) whitespace-nowrap">
                  {worker.specialty}
                </td>

                <td className="py-3.5 px-4 text-xs text-(--text-muted) whitespace-nowrap">
                  {worker.city}
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      worker.is_available
                        ? statusStyles.true.availableColor
                        : statusStyles.false.availableColor
                    }`}
                  >
                    {worker.is_available
                      ? statusStyles.true.availableState
                      : statusStyles.false.availableState}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-xs text-(--text-muted) text-center whitespace-nowrap">
                  <strong className="text-(--text-primary) font-semibold">
                    {worker.completedpProcess || 0}
                  </strong>
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5 font-bold text-(--text-muted)">
                    <span>{worker.rating}</span>
                    <Star
                      size={15}
                      className="fill-(--iconRate-color) text-(--iconRate-color)"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WorkerTable;
