
import React from "react";

const InventoryStats = ({ products }) => {
  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity),
    0
  );

  const lowStock = products.filter(
    (product) => product.quantity > 0 && product.quantity <= 10
  ).length;

  const outOfStock = products.filter(
    (product) => product.quantity === 0
  ).length;

  const stats = [
    { title: "Total Products", value: products.length, icon: "▦", color: "text-[#F5B942]" },
    { title: "Total Stock", value: totalStock, icon: "▤", color: "text-[#13BFA9]" },
    { title: "Low Stock", value: lowStock, icon: "⚠", color: "text-orange-400" },
    { title: "Out of Stock", value: outOfStock, icon: "○", color: "text-red-400" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-[#1D190F] border border-[#302719] rounded-2xl p-5 hover:border-[#8C692B] transition"
        >
          <div className="flex justify-between items-center">
            <p className="text-sm text-[#A6A39C]">{stat.title}</p>
            <span className={`text-2xl ${stat.color}`}>
              {stat.icon}
            </span>
          </div>

          <h2 className="text-3xl font-semibold mt-4">
            {stat.value.toLocaleString("en-IN")}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default InventoryStats;
