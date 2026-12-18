import { NavLink } from "react-router";
import { Loader, LogOut } from "lucide-react";
import { useContext } from "react";
import SidebarContext from "../../context/contextStore";
import { useLogout } from "../../Hooks/auth/useLogout";
import { navList } from "../../utils/Arrays/client/Sidebar";

function ClientSidebar() {
  const isOpen = useContext(SidebarContext)?.isOpen;
  const { mutate: logout, isPending } = useLogout();
  return (
    <section
      className={`duration-200 p-4 bg-(--card-surface) transition-transform ${isOpen ? "translate-x-72 absolute" : "translate-x-0"} lg:translate-x-0 lg:static`}
    >
      <div className="w-30 md:w-60">
        <div className="w-30 flex flex-col md:flex-row items-center ">
          <img src="/platformLogo.png" alt="logo" />
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-xs md:text-sm bg-(--Brand-Emerald-Dark) px-2 rounded-2xl">
              Client
            </h3>
            <p className="text-[10px] w-24 block">خدمات الصيانة المنزلية</p>
          </div>
        </div>
        <hr className="my-4 text-(--border-color)" />
        <div className="flex flex-col items-start gap-10 justify-between h-screen">
          <nav className="w-full">
            <ul className="flex flex-col text-start gap-10">
              {navList.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/client"}
                    className={({ isActive }) =>
                      `text-xs py-1 px-2 leading-5 md:py-2 md:px-4 md:text-lg rounded-2xl block transition-all ${isActive ? "bg-(--BrandEmerald-Color) text-black  shadow-(--shadow)" : "hover:bg-(--card-surface) "}`
                    }
                  >
                    <item.icon className="inline ml-2" />
                    {item.namePage}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-5 items-start w-full">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 md:w-10 md:h-10 flex items-center justify-center text-(--BrandEmerald-Color) bg-(--bg-canvas) rounded-lg border border-(--border-color)">
                م
              </span>
              <h2 className="text-xs md:text-lg">مصطفى السيد</h2>
            </div>
            <button
              onClick={() => logout()}
              disabled={isPending}
              className="bg-(--bg-canvas) w-full py-2 px-2 rounded-2xl text-xs  border-(--border-color) flex items-center justify-center gap-4 cursor-pointer hover:bg-[#b01c1c] duration-150 transition-all"
            >
              {isPending ? (
                <>
                  <span
                    className={`font-bold ${isPending && "animate-pulse"} `}
                  >
                    جارى تسجيل خروج
                  </span>
                  <Loader size={20} className="animate-spin" />
                </>
              ) : (
                <>
                  <span>تسجيل خروج</span>
                  <LogOut size={12} className="inline ml-2 md:hidden" />
                  <LogOut size={20} className="hidden ml-2 md:block" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientSidebar;
