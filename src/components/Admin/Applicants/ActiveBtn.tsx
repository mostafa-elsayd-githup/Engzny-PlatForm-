import { CircleCheckBig, Loader } from "lucide-react";
import { useActiveAcount } from "../../../Hooks/admin/useApplicants/useActiveAcount";

function ActiveBtn({ id, is_active }: { id: string; is_active: boolean }) {  
  const { mutate: activeId, isPending } = useActiveAcount();
  return (
    <button
      disabled={is_active}
      onClick={async () => activeId(id)}
      type="button"
      className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer bg-(--BrandEmerald-Color) hover:bg-(--text-muted)"
    >
      {isPending ? (
        <>
          <Loader size={20} className="animate-spin" /> جارى التفعيل
        </>
      ) : (
        <>
          <CircleCheckBig size={17} /> تفعيل
        </>
      )}
    </button>
  );
}

export default ActiveBtn;
