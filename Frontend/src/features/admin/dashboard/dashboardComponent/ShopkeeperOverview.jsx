
import React from "react";
import { Store, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ShopkeeperOverview = () => {
  const shopkeepers = [
    { name: "Rahul Sharma", email: "rahul@example.com", products: 124, status: "Active" },
    { name: "Amit Verma", email: "amit@example.com", products: 86, status: "Active" },
    { name: "Priya Singh", email: "priya@example.com", products: 52, status: "Pending" },
    { name: "Karan Mehta", email: "karan@example.com", products: 98, status: "Active" },
  ];

  return (
    <div className="bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#4169E1]/15 flex items-center justify-center">
            <Store size={20} className="text-[#8B9CF7]" />
          </div>

          <div>
            <h2 className="text-white font-semibold">Shopkeepers</h2>
            <p className="text-xs text-[#747B90]">Recently registered</p>
          </div>
        </div>

        <Link
          to="/admin/shopkeepers"
          className="flex items-center gap-1 text-sm text-[#8B9CF7] hover:text-white"
        >
          View All <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="space-y-4">
        {shopkeepers.map((person) => (
          <div
            key={person.email}
            className="flex items-center justify-between gap-3 border-b border-[#292D3A] pb-3 last:border-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-white">{person.name}</p>
              <p className="text-xs text-[#747B90] truncate">{person.email}</p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-sm text-[#C4B5FD]">{person.products} products</p>
              <span className={`text-xs ${person.status === "Active" ? "text-[#8B9CF7]" : "text-amber-400"}`}>
                {person.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopkeeperOverview;
