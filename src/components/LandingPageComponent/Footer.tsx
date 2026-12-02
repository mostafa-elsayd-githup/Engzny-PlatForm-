function Footer() {
  const DropDownMenu: { sec: string; title: string }[] = [
    { sec: "#home", title: "الرئيسية" },
    { sec: "#services", title: "الخدمات" },
    { sec: "#how-it-works", title: " كيف تعمل المنصة؟" },
  ];
  return (
    <footer
      id="contact"
      className="border-t border-(--border-color) bg-(--bg-canvas) text-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2 flex flex-col items-center">
            <a href="#home" className="flex items-center gap-2.5 w-55 h-25">
              <div className="">
                <img src="/public/platformLogo.png" className="w-full h-full" />
              </div>
            </a>
            <p className="max-w-sm text-xs leading-8 text-(--text-muted)">
              انجزني منصة بتجمع الخدمات ومقدميها في مكان واحد، علشان تسهل عليك
              الوصول للخدمة المناسبة وتوفر وقتك ومجهودك.
            </p>
          </div>
          <div>
            <h3 className="mb-6 font-bold">روابط سريعة</h3>
            <div className="flex flex-col gap-4 text-sm text-(--text-muted)">
              {DropDownMenu.map((item, index) => (
                <a
                  href={item.sec}
                  key={index}
                  className="transition hover:text-(--BrandEmerald-Color)"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-6 font-bold">حسابك</h3>
            <div className="flex flex-col gap-4 text-sm text-(--text-muted)">
              <a
                href="/login"
                className="transition hover:text-(--BrandEmerald-Color)"
              >
                تسجيل الدخول
              </a>
              <a
                href="/register"
                className="transition hover:text-(--BrandEmerald-Color)"
              >
                إنشاء حساب
              </a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-center gap-4 border-t border-(--border-color) pt-7 text-center text-xs text-(--text-muted) sm:flex-row">
          <p>© {new Date().getFullYear()} انجزني. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
