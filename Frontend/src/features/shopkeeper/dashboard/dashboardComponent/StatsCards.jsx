
import React from "react";

const stats = [
  {
    title: "Total Products",
    value: "248",
    change: "+12 this month",
    icon: "▦",
    color: "text-[#F5B942]",
  },
  {
    title: "Total Stock",
    value: "1,840",
    change: "Units available",
    icon: "▤",
    color: "text-[#13BFA9]",
  },
  {
    title: "Total Sales",
    value: "₹42,500",
    change: "+8.5% this month",
    icon: "₹",
    color: "text-[#F5B942]",
  },
  {
    title: "Low Stock Items",
    value: "12",
    change: "Needs attention",
    icon: "⚠",
    color: "text-orange-400",
  },
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-[#1D190F] border border-[#302719] rounded-2xl p-5 hover:border-[#8C692B] transition"
        >
          <div className="flex justify-between items-center">
            <p className="text-sm text-[#A6A39C]">{item.title}</p>
            <span className={`text-2xl ${item.color}`}>
              {item.icon}
            </span>
          </div>

          <h2 className="text-2xl font-semibold mt-4">
            {item.value}
          </h2>

          <p className={`text-xs mt-2 ${item.color}`}>
            {item.change}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
