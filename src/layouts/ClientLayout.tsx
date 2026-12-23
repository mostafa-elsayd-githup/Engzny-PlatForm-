import { Outlet } from "react-router";
import ClientHeader from "../components/Client/clientHeader/ClientHeader";
import ClientSidebar from "../components/Client/ClientSidebar";
import { SidebarProvider } from "../context/contextStore";

export default function ClientLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-(--bg-canvas) text-(--text-primary) md:flex">
        <ClientSidebar />
        <main className="min-w-0 flex-1 px-4 pb-24 md:pb-6">
          <ClientHeader />
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}
