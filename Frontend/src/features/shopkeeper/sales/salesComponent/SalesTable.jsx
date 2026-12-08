
import React from "react";

const SalesTable = ({ sales }) => {
  const getStatus = (status) => {
    switch (status) {
      case "Completed":
        return "bg-teal-400/10 text-teal-400";

      case "Pending":
        return "bg-amber-400/10 text-amber-400";

      case "Cancelled":
        return "bg-red-400/10 text-red-400";

      default:
        return "bg-gray-400/10 text-gray-400";
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left min-w-212.5">

        <thead className="bg-[#17140D] text-xs uppercase tracking-wider text-[#A6A39C]">
          <tr>
            <th className="px-6 py-4 font-medium">Order ID</th>
            <th className="px-6 py-4 font-medium">Customer</th>
            <th className="px-6 py-4 font-medium">Date</th>
            <th className="px-6 py-4 font-medium">Product</th>
            <th className="px-6 py-4 font-medium">Amount</th>
            <th className="px-6 py-4 font-medium">Payment</th>
            <th className="px-6 py-4 font-medium">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#302719]">
          {sales.map((sale) => (
            <tr
              key={sale.id}
              className="hover:bg-[#292113]/50 transition"
            >
              <td className="px-6 py-5 text-sm font-medium text-[#F5B942]">
                {sale.id}
              </td>

              <td className="px-6 py-5 text-sm">
                {sale.customer}
              </td>

              <td className="px-6 py-5 text-sm text-[#A6A39C]">
                {new Date(`${sale.date}T00:00:00`).toLocaleDateString("en-IN")}
              </td>

              <td className="px-6 py-5 text-sm">
                {sale.products}
              </td>

              <td className="px-6 py-5 text-sm font-medium">
                ₹{sale.amount.toLocaleString("en-IN")}
              </td>

              <td className="px-6 py-5 text-sm text-[#A6A39C]">
                {sale.payment}
              </td>

              <td className="px-6 py-5">
                <span className={`text-xs px-3 py-1.5 rounded-full ${getStatus(sale.status)}`}>
                  {sale.status}
                </span>
              </td>
            </tr>
          ))}

          {sales.length === 0 && (
            <tr>
              <td
                colSpan="7"
                className="text-center py-12 text-[#A6A39C]"
              >
                No sales records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;
