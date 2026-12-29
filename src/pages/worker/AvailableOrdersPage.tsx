import { ClipboardList } from "lucide-react";
import { CardSkeleton } from "../../components/UI/SkeletonComponent/CardSkeleton";
import EmptyState from "../../components/UI/SkeletonComponent/EmptyState";
import OrderCard from "../../components/Worker/AvailableOrdersCard/OrderCard";
import DinamicHeader from "../../components/Worker/PagesDinamicHeader/DinamicHeader";
import { useAvilbleTask } from "../../Hooks/worker/useGetAvilableTask/useAvilableTask";
import { useConfirmOrder } from "../../Hooks/worker/useGetAvilableTask/useConfirmOrder";
import { useState } from "react";

function AvailableOrdersPage() {
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const { data, isLoading } = useAvilbleTask();
  const { mutate: confirmOrder, isPending } = useConfirmOrder();
  const handleAccept = async (orderId: string) => {
    setAcceptingId(orderId);
    await confirmOrder(orderId);
  };
  return (
    <section className="rounded-2xl p-2">
      <div className="flex flex-col gap-5">
        <DinamicHeader
          mainTitle={`طلبات جديدة بانتظار فني (${(data && data.length) || 0})`}
          someTitle="يتم تحديث القائمة تلقائياً حسب تخصصك"
        />

        {isLoading ? (
          <CardSkeleton count={6} />
        ) : !data?.length ? (
          <EmptyState
            title="لا توجد طلبات متاحة حالياً"
            description="ستظهر هنا الطلبات الجديدة المطابقة لتخصصك فور إضافتها."
            icon={<ClipboardList />}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data &&
              data.map((task, index: number) => {
                return (
                  <OrderCard
                    key={task.id}
                    id={task.id}
                    number={index + 1}
                    address={task.address}
                    phone={task.phone}
                    visitSlot={task.visitSlot}
                    creatTime={task.created_at}
                    category={task.category}
                    notes={task.notes}
                    price={task.price}
                    onAccept={handleAccept}
                    loader={isPending && acceptingId === task.id}
                  />
                );
              })}
          </div>
        )}
      </div>
    </section>
  );
}

export default AvailableOrdersPage;
