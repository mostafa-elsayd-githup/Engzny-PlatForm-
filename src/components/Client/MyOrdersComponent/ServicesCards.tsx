function ServicesCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      <div className="bg-(--card-surface) p-5 rounded-2xl text-start hover:scale-[1.02] transition-all group">
        <div className="flex items-start justify-between">
          <div className="flex flex-col items-start gap-3 text-(--text-muted) text-xs">
            <div>
              <span className="ml-2 text-(--BrandEmerald-Color)">10#</span>
              <span>• 2026-11-26 • 04:00 م</span>
            </div>
            <p className="md:text-lg text-(--text-primary) group-hover:underline">
              صيانة تكييف سبليت 2.25 حصان
            </p>
          </div>
          <span className="text-xs px-2 py-1.5 rounded-2xl text-(--iconList-color) bg-(--iconList-color)/20 ">
            جاري التنفيذ
          </span>
        </div>
        <hr className="border-(--border-color) my-3" />
        <div className="bg-(--bg-canvas) p-4 rounded-2xl">
          <div className="flex flex-col gap-4">
            <div>
              <h6 className="text-xs text-(--text-muted)">الفني المسؤول : </h6>
              <p className="text-sm">مصطفى السيد</p>
            </div>
            <div>
              <h6 className="text-xs text-(--text-muted)">
                العنوان والملاحظات :{" "}
              </h6>
              <p className="text-sm leading-6">
                المعادي، شارع 9 — التكييف لا يبرد ويصدر صوتاً خفيفاً من الوحدة
                الخارجية
              </p>
            </div>
            <div>
              <h6 className="text-xs text-(--text-muted)">التكلفه : </h6>
              <span className="text-(--BrandEmerald-Color) font-bold">
                420 ج.م
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesCards;
