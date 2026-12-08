
import React from "react";

const sales = [
  { id: "#ORD-101", customer: "Rahul Sharma", amount: 2499, status: "Completed" },
  { id: "#ORD-102", customer: "Amit Kumar", amount: 1599, status: "Pending" },
  { id: "#ORD-103", customer: "Priya Singh", amount: 3999, status: "Completed" },
  { id: "#ORD-104", customer: "Neha Verma", amount: 899, status: "Completed" },
];

const RecentSales = () => {
  return (
    <div className="bg-[#1D190F] border border-[#302719] rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-[#302719]">
        <h2 className="font-semibold text-lg">Recent Sales</h2>
        <p className="text-xs text-[#A6A39C] mt-1">
          Latest transactions from your store
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-150">
          <thead className="bg-[#17140D] text-xs uppercase text-[#A6A39C]">
            <tr>
              <th className="px-5 py-4 font-medium">Order ID</th>
              <th className="px-5 py-4 font-medium">Customer</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#302719]">
            {sales.map((sale) => (
              <tr key={sale.id} className="hover:bg-[#292113]/50">
                <td className="px-5 py-4 text-sm text-[#F5B942]">
                  {sale.id}
                </td>
                <td className="px-5 py-4 text-sm">{sale.customer}</td>
                <td className="px-5 py-4 text-sm">
                  ₹{sale.amount.toLocaleString("en-IN")}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      sale.status === "Completed"
                        ? "bg-teal-400/10 text-teal-400"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {sale.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentSales;
