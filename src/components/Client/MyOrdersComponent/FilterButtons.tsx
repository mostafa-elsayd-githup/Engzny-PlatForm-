import { useState } from "react";
import { buttonsList } from "../../../utils/Arrays/client/FilterBtn";
import useFilterSTBtn from "../../../store/FilterSTBtn";

function FilterButtons() {
  const [isActiveBtn, setIsActiveBtn] = useState<string>(buttonsList[0]);
  
  const { setBtnStatus } = useFilterSTBtn();
  const filtring = (tab: string) => {    
    setIsActiveBtn(tab);
    setBtnStatus(tab);
  };
  return (
    <div className="flex flex-col md:flex-row justify-between items-start gap-4 my-4 bg-(--Brand-Emerald-Dark)/4 border border-(--border-color) rounded-2xl py-4 md:py-4 px-2 md:px-4">
      <div className="flex items-center gap-2 flex-wrap">
        {buttonsList.map((button, index) => (
          <button
            key={index}
            value={button}
            onClick={() => filtring(button)}
            className={`w-24 md:w-25 py-2 text-sm rounded-2xl cursor-pointer transition-all duration-150
               ${isActiveBtn === button ? "bg-(--BrandEmerald-Color) font-bold" : "bg-(--bg-canvas)"}`}
          >
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterButtons;
