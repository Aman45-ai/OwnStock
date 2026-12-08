
import React, { useState } from "react";
import InventoryStats from "./inventoryComponent/InventoryStats";
import InventoryBar from "./inventoryComponent/InventoryBar";
import InventoryTable from "./inventoryComponent/InventoryTable";
import AddProduct from "./inventoryComponent/AddProduct";

const InventoryContent = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Wireless Mouse",
      sku: "OWN-001",
      category: "Electronics",
      price: 599,
      quantity: 25,
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      sku: "OWN-002",
      category: "Electronics",
      price: 1499,
      quantity: 8,
    },
    {
      id: 3,
      name: "USB Cable",
      sku: "OWN-003",
      category: "Accessories",
      price: 199,
      quantity: 0,
    },
    {
      id: 4,
      name: "Laptop Stand",
      sku: "OWN-004",
      category: "Accessories",
      price: 899,
      quantity: 15,
    },
  ]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);

  // Add new product
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      name: newProduct.name ?? newProduct.productName ?? "",
      sku: newProduct.sku ?? "",
      category: newProduct.category ?? "Other",
      price: Number(newProduct.price ?? newProduct.sellingPrice ?? newProduct.purchasePrice ?? 0),
      quantity: Number(newProduct.quantity ?? 0),
    };

    setProducts((prev) => [...prev, product]);
    setShowModal(false);
  };

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const productName = (product.name ?? "").toLowerCase();
    const productSku = (product.sku ?? "").toLowerCase();
    const searchText = search.toLowerCase();

    const matchesSearch =
      productName.includes(searchText) ||
      productSku.includes(searchText);

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#100E08] text-[#E8E4DA] p-5 md:p-8 space-y-7">

      <div>
        <p className="text-[#F5B942] text-sm font-medium mb-2">
          SHOPKEEPER PANEL
        </p>

        <h1 className="text-2xl md:text-3xl font-semibold">
          Inventory
        </h1>

        <p className="text-[#A6A39C] text-sm mt-2">
          Manage and monitor your store products.
        </p>
      </div>

      <InventoryStats products={products} />

      <div className="bg-[#1D190F] border border-[#302719] rounded-2xl overflow-hidden">

        <InventoryBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          onAdd={() => setShowModal(true)}
        />

        <InventoryTable products={filteredProducts} />

      </div>

      {showModal && (
        <AddProduct
          onClose={() => setShowModal(false)}
          onAdd={addProduct}
        />
      )}

    </div>
  );
};

export default InventoryContent;
