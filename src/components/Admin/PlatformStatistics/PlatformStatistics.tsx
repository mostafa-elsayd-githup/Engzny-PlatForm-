import { PlatformStatisticsList } from "../../../utils/Arrays/admin/PlateForm";

function PlatformStatistics() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 py-4">
      {PlatformStatisticsList.map((item) => (
        <div
          key={item.id}
          className="bg-(--card-surface) flex items-center justify-around text-xs p-4 rounded-2xl"
        >
          <div className="flex flex-col gap-5">
            <span className="w-10 h-10" style={{ color: `var(${item.color})` }}>
              <item.icon size={25} />
            </span>
            <span
              className="text-(--BrandEmerald-Color) "
              style={{ color: `var(${item.color})` }}
            >
              {item.someTitle}
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <span className="text-[10px] md:text-lg">{item.mainTitle}</span>
            <h5 className="text-xl md:text-3xl">{item.rating}</h5>
          </div>
        </div>
      ))}
    </section>
  );
}

export default PlatformStatistics;
