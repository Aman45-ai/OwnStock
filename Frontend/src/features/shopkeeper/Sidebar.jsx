
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  ReceiptText,
  LogOut,
  Package,
} from "lucide-react";
import { toast } from "sonner";
import authServices from "../../services/auth.services";

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/shopkeeper/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Inventory",
      path: "/shopkeeper/inventory",
      icon: Boxes,
    },
    {
      name: "Sales",
      path: "/shopkeeper/sales",
      icon: ReceiptText,
    },
  ];

  const handleLogout = async () => {
    try {
      await authServices.logoutApi("/auth/logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("currentUser");

      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.log(error)
      toast.error(
        error.response?.data?.message || "Logout failed!"
      );
    }
  };

  return (
    <aside className="w-64 min-h-screen bg-[#100E08] border-r border-[#302719] flex flex-col">
      <div className="px-5 pt-7 pb-8">
        <div className="flex items-center justify-center gap-2">
          <Package size={43} className="text-[#13BFA9]" strokeWidth={1.8} />
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="text-[#F5F3ED]">Own</span>
            <span className="text-[#13BFA9]">Stock</span>
          </h1>
        </div>
      </div>

      <div className="px-5 mb-3">
        <p className="text-[#C49A4A] text-xs font-medium tracking-wider">
          SHOPKEEPER PANEL
        </p>
      </div>

      <nav className="flex-1 px-2 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 border-l-4 ${
                  isActive
                    ? "bg-[#302312] text-[#F5B942] border-[#F5B942]"
                    : "text-[#A6A39C] border-transparent hover:bg-[#1D190F] hover:text-[#F5F3ED]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
                  <span className="text-base font-medium">{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-3 pb-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
        >
          <LogOut size={21} />
          <span className="text-base font-medium">Logout</span>
        </button>
      </div>

      <div className="p-5 border-t border-[#302719]">
        <p className="text-xs text-[#77736B] text-center">
          OwnStock © 2026
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
