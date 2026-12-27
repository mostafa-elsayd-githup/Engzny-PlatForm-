import { ClipboardList } from "lucide-react";
import { useGetMyOrders } from "../../../Hooks/client/useMyOrder/useGetMyOrder";
import EmptyState from "../../UI/SkeletonComponent/EmptyState";
import ClientOrderCard from "./ServicesCards";
import { CardSkeleton } from "../../UI/SkeletonComponent/CardSkeleton";
import { FilterOrder } from "../../../utils/client/filterOrders";
import { useMemo } from "react";
import useFilterSTBtn from "../../../store/FilterSTBtn";

function ServicePage() {
  const { data, isLoading } = useGetMyOrders();

  
  const { btnstatus } = useFilterSTBtn();
  const filteredOrders = useMemo(
    () => FilterOrder(data ?? [], btnstatus),
    [data, btnstatus],
  );

  if (isLoading) return <CardSkeleton count={5} />;
  if (!filteredOrders || !filteredOrders.length)
    return (
      <EmptyState
        title="لا توجد طلبات مسجلة حتى الآن"
        description="احجز خدمة صيانة جديدة لمتابعة حالة الطلب والفني المسؤول من هنا."
        icon={<ClipboardList />}
      />
    );
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      {filteredOrders &&
        filteredOrders.map((item, index: number) => (
          <ClientOrderCard
            key={item.id}
            id={item.id}
            number={index + 1}
            address={item.address}
            visitSlot={item.visitSlot}
            creatTime={item.created_at}
            status={item?.status}
            category={item.category}
            notes={item.notes}
            price={item?.price}
            technician="مصطفى السيد"
          />
        ))}
    </div>
  );
}

export default ServicePage;
