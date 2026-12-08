
import React from "react";
import { UserRound, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const IndividualOverview = () => {
  const individuals = [
    { name: "Ananya Gupta", email: "ananya@example.com", items: 12, status: "Active" },
    { name: "Rohit Kumar", email: "rohit@example.com", items: 8, status: "Active" },
    { name: "Neha Sharma", email: "neha@example.com", items: 15, status: "Active" },
    { name: "Arjun Singh", email: "arjun@example.com", items: 5, status: "Pending" },
  ];

  return (
    <div className="bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#C4B5FD]/15 flex items-center justify-center">
            <UserRound size={20} className="text-[#C4B5FD]" />
          </div>

          <div>
            <h2 className="text-white font-semibold">Individuals</h2>
            <p className="text-xs text-[#747B90]">Recently registered</p>
          </div>
        </div>

        <Link
          to="/admin/individuals"
          className="flex items-center gap-1 text-sm text-[#C4B5FD] hover:text-white"
        >
          View All <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="space-y-4">
        {individuals.map((person) => (
          <div
            key={person.email}
            className="flex items-center justify-between gap-3 border-b border-[#292D3A] pb-3 last:border-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-white">{person.name}</p>
              <p className="text-xs text-[#747B90] truncate">{person.email}</p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-sm text-[#C4B5FD]">{person.items} items</p>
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

export default IndividualOverview;
