import useFilter from "../../../store/FilterBtns";
import usefilterInput from "../../../store/filterInput";
import type { ApplicantType } from "../../../Types/admin/ApplicantCard";
export const useFiltering = (data: ApplicantType[]) => {
  const { filterInput } = usefilterInput();
  const { btnstatus } = useFilter();
  const trimedtext = filterInput.trim().toLocaleLowerCase();
  const filtringData = data
    ? data.filter((item) => {
        return (
          (btnstatus === "all" || item.active === btnstatus) &&
          (item.city.includes(trimedtext) ||
            item.email.includes(trimedtext) ||
            item.fullName.includes(trimedtext) ||
            item.specialty.includes(trimedtext))
        );
      })
    : [];
  return {filtringData};
};
