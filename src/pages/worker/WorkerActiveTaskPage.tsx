import { ClipboardList } from "lucide-react";
import DinamicHeader from "../../components/Worker/PagesDinamicHeader/DinamicHeader";
import TaskCard from "../../components/Worker/WorkerActiveTaskCard/TaskCard";
import { usePendingOrder } from "../../Hooks/worker/useGetAvilableTask/useGetOrderIsPending";
import EmptyState from "../../components/UI/SkeletonComponent/EmptyState";
import { CardSkeleton } from "../../components/UI/SkeletonComponent/CardSkeleton";
import { useCancelOrder } from "../../Hooks/worker/useGetAvilableTask/useCancelOrder";
import { useState } from "react";
import { useComplitedOrder } from "../../Hooks/worker/useGetAvilableTask/useComplitedOrder";

function WorkerActiveTaskPage() {
  
  const [LoadingState, setLoadingState] = useState<string | null>(null);
  const { data, isLoading } = usePendingOrder();

  const { mutate: cancelOrder, isPending } = useCancelOrder();
  const { mutate: doneOrder, isPending: complitedLoader } = useComplitedOrder();


  const canselOrder = async (cancelId: string) => {
    setLoadingState(cancelId);
    await cancelOrder(cancelId);
  };

  const donetOrder = async (acceptId: string) => {
    setLoadingState(acceptId);
    await doneOrder(acceptId);
  };


  return (
    <section className="p-2 rounded-2xl">
      <div className="flex flex-col gap-5 ">
        <DinamicHeader
          mainTitle={`المهام المسندة إليك حالياً (${data?.length})`}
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
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
            {data &&
              data.map((task, index) => (
                <TaskCard
                  key={task.id}
                  id={task.id}
                  number={index + 1}
                  address={task.address}
                  category={task.category}
                  creatTime={task.created_at}
                  notes={task.notes}
                  price={task.price}
                  visitSlot={task.visitSlot}
                  onCancel={canselOrder}
                  onAccept={donetOrder}
                  cancelLoader={isPending && LoadingState === task.id}
                  complitedLoader={complitedLoader && LoadingState === task.id}
                  phone={task.phone}
                />
              ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default WorkerActiveTaskPage;
