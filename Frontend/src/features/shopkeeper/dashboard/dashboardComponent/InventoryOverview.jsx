
import React from "react";

const InventoryOverview = () => {
  const categories = [
    { name: "Electronics", count: 120, percentage: 75 },
    { name: "Accessories", count: 80, percentage: 50 },
    { name: "Clothing", count: 48, percentage: 30 },
  ];

  return (
    <div className="bg-[#1D190F] border border-[#302719] rounded-2xl p-5">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-semibold text-lg">Inventory Overview</h2>
          <p className="text-xs text-[#A6A39C] mt-1">
            Products by category
          </p>
        </div>

        <span className="text-[#F5B942] text-sm">View all →</span>
      </div>

      <div className="space-y-6">
        {categories.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-2">
              <span>{item.name}</span>
              <span className="text-[#A6A39C]">{item.count} products</span>
            </div>

            <div className="w-full h-2 bg-[#100E08] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F5B942] rounded-full"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryOverview;
