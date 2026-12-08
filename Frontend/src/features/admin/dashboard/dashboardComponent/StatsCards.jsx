
import React from "react";
import {
  Users,
  Store,
  UserRound,
  Package,
  TrendingUp,
} from "lucide-react";

const StatsCards = () => {
  const stats = [
    {
      title: "Total Users",
      value: "2,450",
      change: "+12.5%",
      icon: Users,
      color: "#8B9CF7",
      description: "Registered accounts",
    },
    {
      title: "Shopkeepers",
      value: "680",
      change: "+8.2%",
      icon: Store,
      color: "#4169E1",
      description: "Business accounts",
    },
    {
      title: "Individuals",
      value: "1,770",
      change: "+15.4%",
      icon: UserRound,
      color: "#C4B5FD",
      description: "Personal accounts",
    },
    {
      title: "Total Products",
      value: "8,920",
      change: "+6.8%",
      icon: Package,
      color: "#A5B4FC",
      description: "Across the platform",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-5 hover:border-[#596FC5] transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#A0A4B8] text-sm font-medium">
                  {item.title}
                </p>

                <h2 className="text-2xl font-bold text-white mt-3">
                  {item.value}
                </h2>
              </div>

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <Icon size={23} style={{ color: item.color }} />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-5">
              <span className="flex items-center gap-1 text-[#8B9CF7] text-xs font-semibold">
                <TrendingUp size={14} />
                {item.change}
              </span>

              <span className="text-[#747B90] text-xs">
                {item.description}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
