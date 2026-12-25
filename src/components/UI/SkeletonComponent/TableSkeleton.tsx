
function TableSkeleton({ count = 4 }: { count: number }) {
  return (
    <div className="bg-(--card-surface) border border-(--border-color) rounded-2xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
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

          <tbody className="divide-y divide-(--border-color)">
            {Array.from({ length: count }).map((_, index) => (
              <tr key={index} className="animate-pulse">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-(--border-color)" />
                    <div className="h-4 w-32 rounded bg-white/10" />
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="h-4 w-24 rounded bg-white/10" />
                </td>
                <td className="py-3.5 px-4">
                  <div className="h-3.5 w-20 rounded bg-white/10" />
                </td>
                <td className="py-3.5 px-4">
                  <div className="h-6 w-16 rounded-full bg-white/10" />
                </td>
                <td className="py-3.5 px-4">
                  <div className="h-3.5 w-24 rounded bg-white/10" />
                </td>
                <td className="py-3.5 px-4">
                  <div className="h-4 w-12 rounded bg-white/10" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableSkeleton;
