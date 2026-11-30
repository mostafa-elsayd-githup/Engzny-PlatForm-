function UserForm() {
  return (
    <main className="bg-(--card-surface) text-start my-4 p-5 rounded-2xl">
      <div className="border-b border-(--border-color) pb-2 mb-2">
        <h1>بيانات العميل والعناوين المحفوظة</h1>
      </div>
      <form className="grid grid-cols-12 gap-4">
        <div className="grid col-span-12 md:col-span-6 gap-2 text-sm text-(--text-muted) ">
          <label htmlFor="name">الاسم كامل</label>
          <input
            id="name"
            type="text"
            placeholder="مصطفى السيد "
            className="outline-0 bg-(--bg-canvas) text-white rounded-2xl py-1.5 px-3"
          />
        </div>
        <div className="grid col-span-12 md:col-span-6 gap-2 text-sm text-(--text-muted)">
          <label htmlFor="phone">رقم الهاتف</label>
          <input
            id="phone"
            type="text"
            placeholder="01xxxxxxxxx"
            className="outline-0 bg-(--bg-canvas) text-white rounded-2xl py-1.5 px-3"
          />
        </div>
        <div className="grid col-span-12 gap-2 text-sm text-(--text-muted)">
          <label htmlFor="address">العنوان</label>
          <input
            id="address"
            type="text"
            placeholder="المنوفيه - الباجور - بجوار فيلا السرايا"
            className="outline-0 bg-(--bg-canvas) text-white rounded-2xl py-1.5 px-3"
          />
        </div>
      </form>
    </main>
  );
}

export default UserForm;
