import { create } from "zustand";
interface InputType {
  filterInput: string;
  setFilterInput: (text: string) => void;
}

 const usefilterInput = create<InputType>((set) => ({
  filterInput: "",
  setFilterInput: (textInput: string) => set({ filterInput: textInput }),
}));
export default usefilterInput