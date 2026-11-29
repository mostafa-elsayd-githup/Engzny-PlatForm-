import { PlusCircle } from "lucide-react";
import { useState } from "react";
function FilterButtons() {
  const buttonsList: string[] = ["الكل","قيد الانتظار","جارى التنفيذ","مكتمل","ملغى"];
  const [isActiveBtn, setIsActiveBtn] = useState<string>(buttonsList[0]);
  return (
    <div className="flex flex-col md:flex-row justify-between items-start gap-4 my-4 bg-(--Brand-Emerald-Dark)/4 border border-(--border-color) rounded-2xl py-4 md:py-4 px-2 md:px-4">
      <div className="flex items-center gap-2 flex-wrap">
        {buttonsList.map((button, index) => (
          <button
            key={index}
            value={button}
            onClick={() => setIsActiveBtn(button)}
            className={`w-24 md:w-25 py-2 text-sm rounded-2xl cursor-pointer transition-all duration-150
               ${isActiveBtn === button ? "bg-(--BrandEmerald-Color) font-bold" : "bg-(--bg-canvas)"}`}
          >
            {button}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-1 bg-(--BrandEmerald-Color) hover:bg-(--Brand-Emerald-Dark) transition-all py-1.5 px-2 rounded-2xl cursor-pointer">
        <PlusCircle size={20} /> طلب صيانه جديده
      </button>
    </div>
  );
}

export default FilterButtons;
