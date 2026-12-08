
import React from "react";

const InventoryBar = ({
  search,
  setSearch,
  category,
  setCategory,
  onAdd,
}) => {
  return (
    <div className="p-5 border-b border-[#302719] flex flex-col lg:flex-row lg:items-center justify-between gap-4">

      <div>
        <h2 className="text-lg font-semibold">All Products</h2>
        <p className="text-xs text-[#A6A39C] mt-1">
          View and manage your store inventory
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#100E08] border border-[#403421] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#F5B942] placeholder:text-[#77736B]"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-[#100E08] border border-[#403421] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#F5B942]"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>

        <button
          onClick={onAdd}
          className="bg-[#F5B942] hover:bg-[#e9aa2e] text-[#171109] font-semibold px-5 py-2.5 rounded-lg whitespace-nowrap transition"
        >
          + Add Product
        </button>
      </div>
    </div>
  );
};

export default InventoryBar;
