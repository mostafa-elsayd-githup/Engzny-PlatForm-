import { Plus } from "lucide-react";
import { useContext } from "react";
import FormsContext from "../../../context/ToggleForm";
import { useService } from "../../../Hooks/admin/useAddService/useService";

function ServicesHeader() {
  const openForm = useContext(FormsContext)?.openForm;
  const { data } = useService();

  return (
    <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between ">
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-sm md:text-xl">
          كتالوج الخدمات والأسعار الرسمية{" "}
          <span className="text-(--text-muted) text-xs">
            ( {data?.length || 0} خدمه )
          </span>
        </h1>
        <p className="text-[12px] md:text-xs text-start text-(--text-muted)">
          تحديد التكلفة الأساسية لكل تخصص وحزم المعاينة
        </p>
      </div>
      <button
        onClick={() => openForm?.("add-service")}
        className="flex items-center gap-2 text-xs sm:text-[15px] bg-(--BrandEmerald-Color) hover:bg-(--Brand-Emerald-Dark) transition-all py-2.5 px-2 rounded-md cursor-pointer"
      >
        اضافه خدمه جديده <Plus size={20} />
      </button>
    </div>
  );
}

export default ServicesHeader;
