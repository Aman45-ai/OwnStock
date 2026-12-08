
import React from "react";

const actions = [
  { title: "Add Product", icon: "+", description: "Add a new item" },
  { title: "Manage Stock", icon: "▦", description: "Update inventory" },
  { title: "View Sales", icon: "₹", description: "Check transactions" },
  { title: "Customers", icon: "♙", description: "Manage customers" },
];

const QuickActions = () => {
  return (
    <section>
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            className="text-left bg-[#1D190F] border border-[#302719] hover:border-[#F5B942] rounded-xl p-4 transition group"
          >
            <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#F5B942]/10 text-[#F5B942] text-xl group-hover:bg-[#F5B942] group-hover:text-[#100E08] transition">
              {action.icon}
            </span>

            <h3 className="font-medium mt-3">{action.title}</h3>
            <p className="text-xs text-[#A6A39C] mt-1">
              {action.description}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
