
import React, { useState } from "react";

const AddSale = ({ onClose, onAdd, products = [] }) => {
  const [formData, setFormData] = useState({
    productId: "",
    quantity: "",
    unitPrice: "",
    paymentMethod: "Cash",
  });

  const [error, setError] = useState("");

  const selectedProduct = products.find(
    (product) =>
      String(product._id || product.id) === formData.productId
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setError("");

    if (name === "productId") {
      const product = products.find(
        (item) => String(item._id || item.id) === value
      );

      setFormData((prev) => ({
        ...prev,
        productId: value,
        unitPrice:
          product?.sellingPrice !== null &&
          product?.sellingPrice !== undefined
            ? String(product.sellingPrice)
            : "",
        quantity: "",
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const quantity = Number(formData.quantity);
  const unitPrice = Number(formData.unitPrice);

  const totalAmount = quantity * unitPrice;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!selectedProduct) {
      setError("Please select a product.");
      return;
    }

    if (selectedProduct.quantity < 1) {
      setError("This product is out of stock.");
      return;
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (quantity > selectedProduct.quantity) {
      setError("Insufficient stock available.");
      return;
    }

    if (
      formData.unitPrice === "" ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      setError("Please enter a valid selling price.");
      return;
    }

    onAdd({
      items: [
        {
          productId: formData.productId,
          quantity,
          unitPrice,
        },
      ],
      paymentMethod: formData.paymentMethod,
    });
  };

  const inputStyle =
    "w-full bg-[#100E08] border border-[#403421] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#F5B942] text-[#E8E4DA] disabled:opacity-50 disabled:cursor-not-allowed";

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
              Add New Sale
            </h2>

            <p className="text-xs text-[#A6A39C] mt-1">
              Enter your sale details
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
              Select Product
            </label>

            <select
              required
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Choose a product</option>

              {products.map((product) => (
                <option
                  key={product._id || product.id}
                  value={product._id || product.id}
                  disabled={product.quantity < 1}
                >
                  {product.productName || product.name} - Stock:{" "}
                  {product.quantity}
                </option>
              ))}
            </select>

            {products.length === 0 && (
              <p className="text-xs text-red-400 mt-2">
                No products available in inventory.
              </p>
            )}
          </div>

          {selectedProduct && (
            <div className="bg-[#100E08] border border-[#403421] rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#A6A39C]">
                  Available Stock
                </span>

                <span className="text-sm font-semibold text-[#13BFA9]">
                  {selectedProduct.quantity} units
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Quantity
              </label>

              <input
                required
                type="number"
                name="quantity"
                min="1"
                max={selectedProduct?.quantity || undefined}
                step="1"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                className={inputStyle}
                disabled={!selectedProduct}
              />
            </div>

            <div>
              <label className="text-sm text-[#A6A39C] block mb-2">
                Unit Price (₹)
              </label>

              <input
                required
                type="number"
                name="unitPrice"
                min="0"
                step="0.01"
                value={formData.unitPrice}
                onChange={handleChange}
                placeholder="Selling price"
                className={inputStyle}
                disabled={!selectedProduct}
              />
            </div>

          </div>

          <div>
            <label className="text-sm text-[#A6A39C] block mb-2">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="bg-[#100E08] border border-[#403421] rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#A6A39C]">
                Total Amount
              </span>

              <span className="text-xl font-bold text-[#F5B942]">
                ₹
                {Number.isFinite(totalAmount)
                  ? totalAmount.toLocaleString("en-IN")
                  : "0"}
              </span>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}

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
              disabled={
                !selectedProduct ||
                selectedProduct.quantity < 1 ||
                !formData.quantity ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > selectedProduct.quantity ||
                formData.unitPrice === "" ||
                !Number.isFinite(unitPrice) ||
                unitPrice < 0
              }
              className="
                bg-[#F5B942]
                text-[#171109]
                font-semibold
                px-5 py-2.5 rounded-lg
                hover:bg-[#e9aa2e]
                disabled:opacity-40
                disabled:cursor-not-allowed
                transition-colors
              "
            >
              Add Sale
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default AddSale;
