
import React from "react";
import { useLocation } from "react-router-dom";
import {
  Store,
  Users,
  Package,
  ShoppingCart,
  Activity,
  Settings,
} from "lucide-react";

const sections = {
  "/admin/shopkeepers": {
    title: "Shopkeepers",
    description: "Manage all registered shopkeeper accounts.",
    icon: Store,
  },
  "/admin/individuals": {
    title: "Individuals",
    description: "Manage all registered individual accounts.",
    icon: Users,
  },
  "/admin/users": {
    title: "All Users",
    description: "View and manage all platform users.",
    icon: Users,
  },
  "/admin/products": {
    title: "Products",
    description: "Monitor products across the platform.",
    icon: Package,
  },
  "/admin/sales": {
    title: "Sales",
    description: "Monitor sales and transactions.",
    icon: ShoppingCart,
  },
  "/admin/activities": {
    title: "Activities",
    description: "Review recent platform activity.",
    icon: Activity,
  },
  "/admin/settings": {
    title: "Settings",
    description: "Manage platform settings.",
    icon: Settings,
  },
};

const AdminSection = () => {
  const location = useLocation();
  const section = sections[location.pathname];
  const Icon = section?.icon;

  if (!section) {
    return (
      <div className="p-8 text-white">
        <h1 className="text-2xl font-bold">Page not found</h1>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-8">
      <div className="mb-8">
        <div className="w-12 h-12 rounded-xl bg-[#4169E1]/15 flex items-center justify-center mb-4">
          <Icon size={24} className="text-[#8B9CF7]" />
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          {section.title}
        </h1>

        <p className="text-sm text-[#8B91A3] mt-2">
          {section.description}
        </p>
      </div>

      <div className="bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-6">
        <h2 className="text-white font-semibold text-lg">
          {section.title} Overview
        </h2>

        <p className="text-sm text-[#8B91A3] mt-2">
          This section is ready for integration. The actual data table and
          management actions will be added when the Admin APIs are connected.
        </p>
      </div>
    </div>
  );
};

export default AdminSection;
