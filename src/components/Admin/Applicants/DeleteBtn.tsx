import { Loader, XCircle } from "lucide-react";
import { useDeleteApplicant } from "../../../Hooks/admin/useApplicants/useDeleteApplicant";

function DeleteBtn({ id,is_active }: { id: string; is_active: boolean }) {
  const { mutate: deletedId, isPending } = useDeleteApplicant();

  return (
    <button
      type="button"
      disabled={is_active}
      onClick={() => deletedId(id)}
      title="رفض أو تعطيل"
      className="py-2.5 px-3 rounded-xl text-xs font-semibold border border-(--border-color) bg-(--Primary-color) hover:border-(--error-color) text-(--error-color) transition disabled:opacity-50 cursor-pointer"
    >
      {isPending ? (
        <Loader size={18} className="animate-spin" />
      ) : (
        <XCircle size={17} />
      )}
    </button>
  );
}

export default DeleteBtn;
