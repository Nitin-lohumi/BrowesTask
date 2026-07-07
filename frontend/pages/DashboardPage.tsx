import { Outlet } from "react-router-dom";
import NavBarheader from "../component/NavBarheader";
import DashboardSidebar from "../component/dashboard/DashboardSidebar";
import { useEffect } from "react";

function DashboardPage() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);
  return (
    <div className="min-h-screen bg-slate-100">
      <NavBarheader />
      <div className="grid gap-6 max-w-8xl px-6 py-8 lg:grid-cols-[290px_1fr]">
        <DashboardSidebar />
        <main className="mx-auto min-w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;
