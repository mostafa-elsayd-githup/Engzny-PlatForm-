import { create } from "zustand";

type FilterStore = {
  btnstatus: string | "الكل";
  setBtnStatus: (status: string | "الكل") => void;
};

const useFilterSTBtn = create<FilterStore>((set) => ({
  btnstatus: "الكل",
  setBtnStatus: (status) => set({ btnstatus: status }),
}));

export default useFilterSTBtn;
