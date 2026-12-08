
import React from "react";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Activity,
} from "lucide-react";

const PlatformOverview = () => {
  const overview = [
    {
      title: "Total Sales",
      value: "3,240",
      icon: ShoppingBag,
      color: "#8B9CF7",
    },
    {
      title: "Platform Revenue",
      value: "₹12.8L",
      icon: IndianRupee,
      color: "#C4B5FD",
    },
    {
      title: "Inventory Items",
      value: "8,920",
      icon: Package,
      color: "#A5B4FC",
    },
    {
      title: "Active Accounts",
      value: "2,310",
      icon: Activity,
      color: "#4169E1",
    },
  ];

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-white mb-5">
        Platform Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {overview.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A0A4B8]">{item.title}</p>

                <Icon size={21} style={{ color: item.color }} />
              </div>

              <h3 className="text-2xl font-bold text-white mt-4">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PlatformOverview;
