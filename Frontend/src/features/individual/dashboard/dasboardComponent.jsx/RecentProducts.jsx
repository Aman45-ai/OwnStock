
import { ArrowRight, Package } from "lucide-react";
import product from "../../../../assets/product.png";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../context/AppContext";

const RecentProducts = () => {
  const navigate = useNavigate();

  const { products } = useContext(AppContext);

  const productList = Array.isArray(products) ? products : [];

  const recentProducts = [...productList].slice(-2).reverse();

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const empty = (
    <div className="w-full max-w-full mx-auto mt-5">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B121D] px-6 py-12 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#13AEA8]/10 blur-3xl rounded-full"></div>

        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#123337] border border-[#1B5555] flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(19,174,168,0.12)]">
            <Package size={30} className="text-[#13AEA8]" />
          </div>

          <h1 className="text-2xl font-semibold text-white">
            No Products Yet
          </h1>

          <p className="text-zinc-500 text-sm mt-2">
            Start by adding your first product.
          </p>

          <button
            className="mt-7 inline-flex items-center gap-2 text-white bg-[#13AEA8] hover:bg-[#0fa39e] font-semibold px-5 py-2.5 rounded-lg cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(19,174,168,0.25)]"
            onClick={() => navigate("/individual/new-product")}
          >
            <Package size={18} />
            Add Product
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#0B121D] border border-zinc-800 rounded-xl p-4">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
        <h2 className="text-white text-lg font-semibold">
          Recent Products
        </h2>

        <button
          className="text-zinc-300 text-sm border border-zinc-800 rounded-lg px-3 py-1.5 hover:text-[#09e6f6] hover:border-[#09e6f67c] transition-all cursor-pointer"
          onClick={() => navigate("/individual/products")}
        >
          View all
        </button>
      </div>

      <div>
        {productList.length === 0 ? (
          empty
        ) : (
          recentProducts.map((value) => (
            <div
              key={value._id}
              className="flex flex-wrap lg:flex-nowrap items-center gap-4 py-3 border-b border-zinc-800 last:border-b-0"
            >
              <div className="w-16 h-16 shrink-0 bg-zinc-800 rounded-lg overflow-hidden">
                <img
                  src={product}
                  alt={value.productName || "Product"}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">
                  {value.productName || "Untitled Product"}
                </h3>

                <p className="text-zinc-500 text-sm mt-1 truncate">
                  {value.category || "Uncategorized"}
                  {" • "}
                  {value.brand || "No Brand"}
                </p>
              </div>

              <div className="w-32 shrink-0">
                <p className="text-zinc-200">
                  ₹ {Number(value.purchasePrice || 0).toLocaleString("en-IN")}
                </p>

                <p className="text-zinc-500 text-xs mt-1">
                  Purchased on {formatDate(value.purchaseDate)}
                </p>
              </div>

              <div className="bg-[#06383A] border border-[#07585A] rounded-lg px-3 py-2 w-fit flex flex-col items-center justify-center shrink-0">
                <p className="text-[#13AEA8] text-xs">
                  Warranty till
                </p>

                <p className="text-[#13AEA8] text-sm font-medium">
                  {formatDate(value.warrantyExpiry)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentProducts;
