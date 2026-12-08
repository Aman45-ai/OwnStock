
import React, { useState } from "react";

const AddProduct = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    productName: "",
    sku: "",
    category: "Electronics",
    purchasePrice: "",
    sellingPrice: "",
    quantity: "",
    lowStockThreshold: 5,
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      ...formData,
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice:
        formData.sellingPrice === ""
          ? null
          : Number(formData.sellingPrice),
      quantity: Number(formData.quantity),
      lowStockThreshold: Number(formData.lowStockThreshold),
    });
  };

  const inputStyle =
    "w-full bg-[#100E08] border border-[#403421] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#F5B942] text-[#E8E4DA]";

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div
        className="
          bg-[#1D190F]
          border border-[#403421]
          rounded-2xl p-6
          w-full max-w-lg
          max-h-[90vh] overflow-y-auto

          scrollbar-thin
          [scrollbar-color:#5A4524_#100E08]

          [&::-webkit-scrollbar]:w-2
          [&::-webkit-scrollbar-track]:bg-[#100E08]
          [&::-webkit-scrollbar-track]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-[#5A4524]
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb:hover]:bg-[#F5B942]
        "
      >

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-[#E8E4DA]">
              Add New Product
            </h2>

            <p className="text-xs text-[#A6A39C] mt-1">
              Enter your product details
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-[#A6A39C] hover:text-white text-xl transition-colors"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-sm text-[#A6A39C] block mb-2">
              Product Name
            </label>

            <input
              required
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="Enter product name"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="text-sm text-[#A6A39C] block mb-2">
              SKU
            </label>

            <input
              required
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="Enter SKU"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="text-sm text-[#A6A39C] block mb-2">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={inputStyle}
            >
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Clothing</option>
              <option>Other</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Purchase Price (₹)
              </label>

              <input
                required
                min="0"
                step="0.01"
                type="number"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="Buying price"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Selling Price (₹)
                <span className="text-xs text-[#A6A39C] ml-1">
                  Optional
                </span>
              </label>

              <input
                min="0"
                step="0.01"
                type="number"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                placeholder="Can add later"
                className={inputStyle}
              />
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Quantity
              </label>

              <input
                required
                min="0"
                step="1"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Quantity"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Low Stock Alert
              </label>

              <input
                min="0"
                step="1"
                type="number"
                name="lowStockThreshold"
                value={formData.lowStockThreshold}
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

          </div>

          <div>
            <label className="text-sm text-[#A6A39C] block mb-2">
              Description (Optional)
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="3"
              className={`${inputStyle} resize-none`}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="
                border border-[#403421]
                text-[#A6A39C]
                px-5 py-2.5 rounded-lg
                hover:bg-[#292113]
                transition-colors
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
                bg-[#F5B942]
                text-[#171109]
                font-semibold
                px-5 py-2.5 rounded-lg
                hover:bg-[#e9aa2e]
                transition-colors
              "
            >
              Add Product
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;
