const lowStockProducts = [
  { name: "Mechanical Keyboard", quantity: 4 },
  { name: "Wireless Mouse", quantity: 7 },
  { name: "USB Hub", quantity: 2 },
];

const LowStocks = () => {
  return (
    <div className="bg-[#1D190F] border border-[#302719] rounded-2xl p-5">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="font-semibold text-lg">Low Stock Alert</h2>
          <p className="text-xs text-[#A6A39C] mt-1">
            Products running low
          </p>
        </div>

        <span className="text-orange-400 text-xl">⚠</span>
      </div>

      <div className="space-y-3">
        {lowStockProducts.map((product, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-[#100E08] rounded-xl p-3"
          >
            <div>
              <p className="text-sm font-medium">{product.name}</p>
              <p className="text-xs text-[#A6A39C] mt-1">
                Remaining quantity
              </p>
            </div>

            <span className="text-orange-400 text-sm font-semibold">
              {product.quantity} units
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStocks;
