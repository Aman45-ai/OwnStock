
import React from "react";

const InventoryTable = ({ products }) => {
  const getStatus = (quantity) => {
    if (quantity === 0) {
      return {
        label: "Out of Stock",
        style: "bg-red-400/10 text-red-400",
      };
    }

    if (quantity <= 10) {
      return {
        label: "Low Stock",
        style: "bg-amber-400/10 text-amber-400",
      };
    }

    return {
      label: "In Stock",
      style: "bg-teal-400/10 text-teal-400",
    };
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left min-w-187.5">
        <thead className="bg-[#17140D] text-xs uppercase tracking-wider text-[#A6A39C]">
          <tr>
            <th className="px-6 py-4 font-medium">Product</th>
            <th className="px-6 py-4 font-medium">SKU</th>
            <th className="px-6 py-4 font-medium">Category</th>
            <th className="px-6 py-4 font-medium">Price</th>
            <th className="px-6 py-4 font-medium">Quantity</th>
            <th className="px-6 py-4 font-medium">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#302719]">
          {products.map((product) => {
            const status = getStatus(product.quantity);

            return (
              <tr
                key={product.id}
                className="hover:bg-[#292113]/50 transition"
              >
                <td className="px-6 py-5 text-sm font-medium">
                  {product.name}
                </td>

                <td className="px-6 py-5 text-sm text-[#A6A39C]">
                  {product.sku}
                </td>

                <td className="px-6 py-5 text-sm">
                  {product.category}
                </td>

                <td className="px-6 py-5 text-sm text-[#F5B942]">
                  ₹{product.price.toLocaleString("en-IN")}
                </td>

                <td className="px-6 py-5 text-sm">
                  {product.quantity}
                </td>

                <td className="px-6 py-5">
                  <span className={`text-xs px-3 py-1.5 rounded-full ${status.style}`}>
                    {status.label}
                  </span>
                </td>
              </tr>
            );
          })}

          {products.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-12 text-[#A6A39C]">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
