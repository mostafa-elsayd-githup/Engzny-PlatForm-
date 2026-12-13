import useFilter from "../store/FilterBtns";
import useFilterInput from "../store/filterInput";
import type { ApplicantType } from "../Types/admin/ApplicantCard";

export const useApplicantsFilteringData = (data: ApplicantType[]) => {
  const { filterInput } = useFilterInput();
  const { btnstatus } = useFilter();

  if (data) {
    data.filter((item) => {
      const matchesStatus = btnstatus === "all" || item.active === btnstatus;
      const matchesSearch =
        item.city.includes(filterInput) ||
        item.email.includes(filterInput) ||
        item.fullName.includes(filterInput) ||
        item.specialty.includes(filterInput);

      return matchesStatus && matchesSearch;
    });
  }
};
