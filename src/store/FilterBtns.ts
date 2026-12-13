import { create } from "zustand";

type FilterStore = {
  btnstatus: boolean | "all";
  setBtnStatus: (status: boolean | "all") => void;
};

const useFilter = create<FilterStore>((set) => ({
  btnstatus: "all",
  setBtnStatus: (status) => set({ btnstatus: status }),
}));

export default useFilter;
