import { ClipboardCheck } from "lucide-react";
import EmptyState from "../../components/UI/SkeletonComponent/EmptyState";
import DinamicHeader from "../../components/Worker/PagesDinamicHeader/DinamicHeader";
import ProfitsTable from "../../components/Worker/ProfitsTable/ProfitsTable";
import { useProfitsPage } from "../../Hooks/worker/useProfitsPage/useGetProfitsPage";
import TableSkeleton from "../../components/UI/SkeletonComponent/TableSkeleton";

function ProfitsPage() {
  const { data, isLoading } = useProfitsPage();
  
  return (
    <section className="bg-(--card-surface) p-5 overflow-hidden rounded-2xl">
      <div className="flex flex-col gap-5">
        <DinamicHeader
          mainTitle="سجل العمليات المكتملة والمستحقات"
          someTitle="تفاصيل المهام التي أتممتها بنجاح"
        />
        <div className="max-h-[65vh] overflow-auto">
          {isLoading ? (
            <TableSkeleton count={6} />
          ) : !data?.length ? (
            <EmptyState
              title="لا توجد مهام مكتملة بعد"
              description="ستظهر هنا المهام التي أتممتها بنجاح مع مستحقاتها وتاريخ الإنجاز."
              icon={<ClipboardCheck />}
            />
          ) : (
            <div className="max-h-[65vh] overflow-auto">
              <table className="w-full min-w-180 border-collapse text-right text-sm text-(--text-muted)">
                <thead className="sticky top-0 z-10 bg-(--bg-canvas) text-xs ">
                  <tr className="border-b border-(--border-color)">
                    <th className="px-5 py-4 font-semibold whitespace-nowrap">
                      رقم الطلب
                    </th>
                    <th className="px-5 py-4 font-semibold whitespace-nowrap">
                      الخدمة
                    </th>
                    <th className="px-5 py-4 font-semibold whitespace-nowrap">
                      المنطقة
                    </th>
                    <th className="px-5 py-4 font-semibold whitespace-nowrap">
                      المستحقات
                    </th>
                    <th className="px-5 py-4 font-semibold whitespace-nowrap">
                      تاريخ الإنجاز
                    </th>
                    {/* <th className="px-5 py-4 text-center font-semibold whitespace-nowrap">
                      الحالة
                    </th> */}
                  </tr>
                </thead>
                  {data.map((task, index: number) => (
                    <ProfitsTable
                      key={task.id}
                      orderNum={index + 1}
                      notes={task.notes}
                      address={task.address}
                      price={task.price}
                      completed_at={task.completed_at}
                    />
                  ))}
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProfitsPage;
