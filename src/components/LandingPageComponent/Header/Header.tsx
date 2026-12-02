import { ArrowLeft, Menu, X } from "lucide-react";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const DropDownMenu: { sec: string; title: string }[] = [
    { sec: "#home", title: "الرئيسية" },
    { sec: "#services", title: "الخدمات" },
    { sec: "#how-it-works", title: " كيف تعمل المنصة؟" },
  ];
  return (
    <header className="fixed top-0 z-50 w-full bg-(--bg-canvas)/60 backdrop-blur-xl">
      <nav className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 w-35 h-30">
          <div>
            <img src="/public/platformLogo.png" className="w-full h-full" />
          </div>
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          {DropDownMenu.map((item, index) => (
            <a
              href={item.sec}
              key={index}
              className="transition hover:text-(--BrandEmerald-Color) font-bold"
            >
              {item.title}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/login"
            className="rounded-xl px-4 py-2.5 text-sm font-semibold transition bg-black/50 hover:text-(--BrandEmerald-Color)"
          >
            تسجيل الدخول
          </a>
          <a
            href="/register"
            className="flex items-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-5 py-3 text-sm font-bold text-(--card-surface) shadow-lg shadow-emerald-500/20 transition hover:bg-(--BrandEmerald-Color)"
          >
            ابدأ الآن <ArrowLeft size={16} />
          </a>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-(--text-muted)/40 p-2 text-white lg:hidden"
          aria-label="فتح القائمة"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-(--border-color)/10 bg-(--bg-canvas)/60 text-start p-5 lg:hidden ">
          <div className="flex flex-col gap-4 text-sm text-(--text-primary)">
            {DropDownMenu.map((item, index) => (
              <a
                key={index}
                onClick={() => setMenuOpen(false)}
                href={item.sec}
                className="hover:bg-(--BrandEmerald-Color) hover:text-black p-2 rounded-2xl font-bold duration-200 transition-all"
              >
                {item.title}
              </a>
            ))}

            <a
              href="/register"
              className="rounded-xl bg-(--BrandEmerald-Color) p-3 text-center font-bold text-black"
            >
              ابدأ الآن
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
