
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Users,
  Package,
  ShoppingCart,
  Activity,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Shopkeepers", path: "/admin/shopkeepers", icon: Store },
    { name: "Individuals", path: "/admin/individuals", icon: Users },
    { name: "All Users", path: "/admin/users", icon: Users },
    { name: "Products", path: "/admin/products", icon: Package },
    { name: "Sales", path: "/admin/sales", icon: ShoppingCart },
    { name: "Activities", path: "/admin/activities", icon: Activity },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#111318] border-r border-[#292D3A] flex flex-col">
      <div className="px-6 py-7 border-b border-[#292D3A]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#4169E1]/15 flex items-center justify-center">
            <ShieldCheck size={23} className="text-[#8B9CF7]" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">OwnStock</h1>
            <p className="text-xs text-[#8B91A3]">Admin Panel</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 flex-1">
        <p className="text-xs uppercase tracking-wider text-[#747B90] font-semibold px-3 mb-4">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-[#4169E1]/15 text-[#A9B7FF] border border-[#4169E1]/30"
                      : "text-[#A0A4B8] hover:bg-[#1B1E27] hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-[#292D3A]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#A0A4B8] hover:bg-red-500/10 hover:text-red-400 transition"
        >
          <LogOut size={19} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
