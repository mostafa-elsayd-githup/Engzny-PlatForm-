import { Edit } from "lucide-react";
import { useContext } from "react";
import FormsContext from "../../../../context/ToggleForm";

function EditBtn({ itemId }: { itemId: string }) {
  const openForm = useContext(FormsContext)?.openForm;

  return (
    <button
      type="button"
      className="cursor-pointer"
      onClick={() => openForm?.("edit-service", itemId)}
    >
      <Edit size={20} className="text-(--iconList-color)" />
    </button>
  );
}

export default EditBtn;