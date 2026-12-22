import usefilterInput from "../../../store/filterInput";
import useFilterSTBtn from "../../../store/FilterSTBtn";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";
export const useFilteringService = (data: ServiceItem[]) => {
  const { filterInput } = usefilterInput();
  const { btnstatus } = useFilterSTBtn();
  const trimedtext = filterInput.trim().toLocaleLowerCase();
  const filtringData = data
    ? data.filter((item) => {
        return (
          (btnstatus === "الكل" || item.category === btnstatus) &&
          (item.category.includes(trimedtext) ||
            item.price.includes(trimedtext) ||
            item.title.includes(trimedtext))
        );
      })
    : [];
  return { filtringData };
};
