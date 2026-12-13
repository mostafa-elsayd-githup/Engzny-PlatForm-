import { useState } from "react";
import { btnList } from "../../../utils/Arrays/client/FilterBtn";
import useFilter from "../../../store/FilterBtns";

function FilterBtn() {
  const [isactive, setIsActive] = useState<boolean | "all">(
    btnList[0].filtring,
  );
  const { setBtnStatus } = useFilter();
  const filtring = (tab: boolean | "all") => {
    setIsActive(tab);
    setBtnStatus(tab);
  };
  return (
    <div className="col-span-12 md:col-span-6 flex items-center justify-center gap-8 flex-wrap bg-(--bg-canvas) py-2 rounded-2xl">
      {btnList.map((tab, index) => {
        return (
          <button
            key={index}
            value={tab.text}
            type="button"
            onClick={() => filtring(tab.filtring)}
            className={`py-2 w-18 rounded-xl text-xs font-bold border border-(--border-color) transition cursor-pointer outline-0 ${isactive === tab.filtring ? "border border-(--BrandEmerald-Color) bg-(--BrandEmerald-Color) font-extrabold duration-350 transition-all" : ""}`}
          >
            {tab.text}
          </button>
        );
      })}
    </div>
  );
}

export default FilterBtn;
