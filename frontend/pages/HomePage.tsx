import { Outlet } from "react-router-dom";
import NavBarheader from "../component/NavBarheader";

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBarheader />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default HomePage;
