
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const ShopkeeperLayout = () => {
  return (
    <div className="min-h-screen bg-[#100E08] flex">


      <div className="hidden md:block fixed left-0 top-0 h-screen z-40">
        <Sidebar />
      </div>

      <main className="flex-1 min-w-0 md:ml-64">
        <Outlet />
      </main>

    </div>
  );
};

export default ShopkeeperLayout;
