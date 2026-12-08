
import React from "react";

const SalesBars = ({ search, setSearch, status, setStatus }) => {
  return (
    <div className="p-5 border-b border-[#302719] flex flex-col lg:flex-row lg:items-center justify-between gap-4">

      <div>
        <h2 className="text-lg font-semibold">All Transactions</h2>
        <p className="text-xs text-[#A6A39C] mt-1">
          View and track your sales records
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search orders or customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#100E08] border border-[#403421] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#F5B942] placeholder:text-[#77736B]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-[#100E08] border border-[#403421] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#F5B942] text-[#E8E4DA]"
        >
          <option value="All">All Status</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
};

export default SalesBars;
