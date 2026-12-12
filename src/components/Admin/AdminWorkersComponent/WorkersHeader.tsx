function WorkersHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-md md:text-xl">إدارة شبكة الفنيين المسجلين</h1>
        <p className="text-[12px] md:text-xs text-(--text-muted)">
          إضافة فني جديد، متابعة التقييمات، وتغطية المناطق
        </p>
      </div>
    </div>
  );
}

export default WorkersHeader;
