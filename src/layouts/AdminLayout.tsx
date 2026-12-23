import { Outlet } from "react-router";
import AdminSidebar from "../components/Admin/AdminSidebar";
import PlatformStatistics from "../components/Admin/PlatformStatistics/PlatformStatistics";
import AdminHeader from "../components/Admin/AdminHeader/AdminHeader";
import { SidebarProvider } from "../context/contextStore";

export default function AdminLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-(--bg-canvas) text-(--text-primary) md:flex">
        <AdminSidebar />
        <main className="min-w-0 flex-1 px-4 pb-24 md:pb-6">
          <AdminHeader />
          <PlatformStatistics />
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}
