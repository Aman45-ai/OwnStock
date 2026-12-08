
import React, { useState } from "react";
import SalesStats from "./salesComponent/SalesStats";
import SalesBar from "./salesComponent/SalesBars";
import SalesTable from "./salesComponent/SalesTable";
import AddSale from "./salesComponent/AddSale";

const SalesContent = () => {
  const [sales, setSales] = useState([
    {
      id: "ORD-001",
      customer: "Rahul Sharma",
      date: "2026-12-08",
      products: "Wireless Mouse",
      amount: 599,
      payment: "UPI",
      status: "Completed",
    },
    {
      id: "ORD-002",
      customer: "Amit Kumar",
      date: "2026-12-08",
      products: "Mechanical Keyboard",
      amount: 1499,
      payment: "Card",
      status: "Pending",
    },
    {
      id: "ORD-003",
      customer: "Priya Singh",
      date: "2026-12-07",
      products: "Laptop Stand",
      amount: 899,
      payment: "Cash",
      status: "Completed",
    },
    {
      id: "ORD-004",
      customer: "Neha Verma",
      date: "2026-12-07",
      products: "USB Cable",
      amount: 199,
      payment: "UPI",
      status: "Cancelled",
    },
    {
      id: "ORD-005",
      customer: "Vikram Singh",
      date: "2026-12-06",
      products: "Wireless Mouse",
      amount: 599,
      payment: "Card",
      status: "Completed",
    },
  ]);

  const [inventoryProducts, setInventoryProducts] = useState([
    {
      id: "PROD-001",
      productName: "Wireless Mouse",
      sellingPrice: 599,
      quantity: 25,
    },
    {
      id: "PROD-002",
      productName: "Mechanical Keyboard",
      sellingPrice: 1499,
      quantity: 15,
    },
    {
      id: "PROD-003",
      productName: "Laptop Stand",
      sellingPrice: 899,
      quantity: 12,
    },
    {
      id: "PROD-004",
      productName: "USB Cable",
      sellingPrice: 199,
      quantity: 40,
    },
  ]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showAddSale, setShowAddSale] = useState(false);

  const handleAddSale = (saleData) => {
    const saleItem = saleData.items[0];

    const selectedProduct = inventoryProducts.find(
      (product) => product.id === saleItem.productId
    );

    if (!selectedProduct) {
      return;
    }

    if (saleItem.quantity > selectedProduct.quantity) {
      return;
    }

    const newSale = {
      id: `ORD-${String(sales.length + 1).padStart(3, "0")}`,
      customer: "Walk-in Customer",
      date: new Date().toISOString().split("T")[0],
      products: selectedProduct.productName,
      amount: saleItem.quantity * saleItem.unitPrice,
      payment: saleData.paymentMethod,
      status: "Completed",
    };

    setSales((prev) => [newSale, ...prev]);

    setInventoryProducts((prev) =>
      prev.map((product) =>
        product.id === saleItem.productId
          ? {
              ...product,
              quantity: product.quantity - saleItem.quantity,
            }
          : product
      )
    );

    setShowAddSale(false);
  };

  const filteredSales = sales.filter((sale) => {
    const matchesSearch =
      sale.id.toLowerCase().includes(search.toLowerCase()) ||
      sale.customer.toLowerCase().includes(search.toLowerCase()) ||
      sale.products.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || sale.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#100E08] text-[#E8E4DA] p-5 md:p-8 space-y-7">

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <p className="text-[#F5B942] text-sm font-medium mb-2">
            SHOPKEEPER PANEL
          </p>

          <h1 className="text-2xl md:text-3xl font-semibold">
            Sales
          </h1>

          <p className="text-[#A6A39C] text-sm mt-2">
            Track your store revenue and manage transactions.
          </p>
        </div>

        <button
          onClick={() => setShowAddSale(true)}
          className="bg-[#F5B942] text-[#171109] font-semibold px-5 py-3 rounded-lg hover:bg-[#e9aa2e] transition-colors"
        >
          + Add Sale
        </button>
      </div>

      <SalesStats sales={sales} />

      <div className="bg-[#1D190F] border border-[#302719] rounded-2xl overflow-hidden">
        <SalesBar
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        <SalesTable sales={filteredSales} />
      </div>

      {showAddSale && (
        <AddSale
          products={inventoryProducts}
          onClose={() => setShowAddSale(false)}
          onAdd={handleAddSale}
        />
      )}

    </div>
  );
};



export default SalesContent;
