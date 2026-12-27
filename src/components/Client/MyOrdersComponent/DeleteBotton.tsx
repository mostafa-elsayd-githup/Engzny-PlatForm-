import { LoaderCircle, Trash2 } from "lucide-react";
import { useDeleteOrder } from "../../../Hooks/client/useMyOrder/useDeleteMyOrder";

function DeleteBotton({ itemId }: { itemId: string }) {
  const { mutate: CancelOrder, isPending } = useDeleteOrder();
  return (
    <button
      type="button"
      onClick={() => CancelOrder(itemId)}
      aria-label="حذف الطلب"
      title="حذف الطلب"
      className="inline-flex items-center gap-1 rounded-full border border-(--error-color)/30 bg-(--error-color)/10 px-2.5 py-1 text-[11px] font-medium text-(--error-color) transition-colors hover:border-(--error-color)/60 hover:bg-(--error-color)/20 cursor-pointer"
    >
      {isPending ? (
        <LoaderCircle size={18} className="animate-spin w-10" />
      ) : (
        <>
          <Trash2 size={12} />
          <span className="hidden sm:inline">حذف</span>
        </>
      )}
    </button>
  );
}

export default DeleteBotton;
