import { Outlet } from "react-router";
import WorkerHeader from "../components/Worker/WoerkerMainHeader/WorkerHeader";
import { SidebarProvider } from "../context/contextStore";
import WorkerSidebar from "../components/Worker/WorkerSidebar";
import WorkerPlatformStatistics from "../components/Worker/WorkerPlatformStatistics/WorkerPlatformStatistics";

export default function WorkerLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-(--bg-canvas) text-(--text-primary) md:flex">
        <WorkerSidebar />
        <main className="min-w-0 flex-1 px-4 pb-24 md:pb-6">
          <WorkerHeader />
          <WorkerPlatformStatistics />
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}
