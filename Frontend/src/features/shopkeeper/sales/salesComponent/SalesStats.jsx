
import React from "react";

const SalesStats = ({ sales }) => {
  const totalRevenue = sales
    .filter((sale) => sale.status === "Completed")
    .reduce((total, sale) => total + sale.amount, 0);

  const totalOrders = sales.length;

  const completedSales = sales.filter(
    (sale) => sale.status === "Completed"
  ).length;

  const pendingOrders = sales.filter(
    (sale) => sale.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: "₹",
      color: "text-[#F5B942]",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: "▤",
      color: "text-[#13BFA9]",
    },
    {
      title: "Completed Sales",
      value: completedSales,
      icon: "✓",
      color: "text-[#13BFA9]",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: "◷",
      color: "text-orange-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-[#1D190F] border border-[#302719] rounded-2xl p-5 hover:border-[#8C692B] transition"
        >
          <div className="flex justify-between items-center">
            <p className="text-sm text-[#A6A39C]">
              {stat.title}
            </p>

            <span className={`text-2xl ${stat.color}`}>
              {stat.icon}
            </span>
          </div>

          <h2 className="text-2xl font-semibold mt-4">
            {stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default SalesStats;
