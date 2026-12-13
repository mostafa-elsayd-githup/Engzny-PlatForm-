import { Search } from "lucide-react";
import usefilterInput from "../../../store/filterInput";
function SreachInput() {
  const { setFilterInput } = usefilterInput();
  return (
    <div className="col-span-12 md:col-span-6 relative">
      <Search
        size={18}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
      />
      <input
        type="text"
        onChange={(e) => setFilterInput(e.target.value)}
        placeholder="ابحث بالاسم، البريد الإلكتروني، التخصص، أو المدينة..."
        className="w-full pr-10 pl-4 py-2.5 rounded-xl text-sm border border-(--border-color) bg-(--bg-canvas) text-(--text-primary) placeholder:text-(--text-muted) placeholder:text-[10px] placeholder:sm:text-sm focus:outline-none focus:border-(--BrandEmerald-Color) transition"
      />
    </div>
  );
}

export default SreachInput;
