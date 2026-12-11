import { LoaderCircle, Trash } from "lucide-react";
import { useDeleteCard } from "../../../../Hooks/admin/useAddService/useDeleteCard";
function DeleteBtn({ itemId }: { itemId: string }) {
  const { mutate: deleteedcard, isPending } = useDeleteCard();
  const deleteCard = ({ itemId }: { itemId: string }) => {
    deleteedcard(itemId);
  };
  return (
    <button
      disabled={isPending}
      onClick={() => deleteCard({ itemId })}
      className="cursor-pointer text-(--text-muted) hover:text-(--error-color) transition-colors"
    >
      {isPending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <Trash size={20} />
      )}
    </button>
  );
}

export default DeleteBtn;
