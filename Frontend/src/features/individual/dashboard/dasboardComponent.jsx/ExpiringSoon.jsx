
import { useContext } from "react";
import product from "../../../../assets/product.png";
import { Package, CalendarClock } from "lucide-react";
import { AppContext } from "../../../../context/AppContext";

const ExpiringSoon = () => {
  const { products } = useContext(AppContext);

  const productList = Array.isArray(products) ? products : [];

  const getDaysLeft = (value) => {
    const expiryDate = new Date(value.warrantyExpiry);

    if (Number.isNaN(expiryDate.getTime())) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    expiryDate.setHours(0, 0, 0, 0);

    return Math.ceil(
      (expiryDate.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
    );
  };

  const expiringSoon = productList
    .filter((value) => {
      if (!value.warrantyExpiry) return false;

      const daysLeft = getDaysLeft(value);

      return daysLeft !== null && daysLeft > 0 && daysLeft <= 30;
    })
    .map((value) => ({
      ...value,
      daysLeft: getDaysLeft(value),
    }))
    .sort((a, b) => a.daysLeft - b.daysLeft);

  const empty = (
    <div className="w-full max-w-full mx-auto mt-5">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B121D] px-6 py-12 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#13AEA8]/10 blur-3xl rounded-full"></div>

        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#123337] border border-[#1B5555] flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(19,174,168,0.12)]">
            <Package size={30} className="text-[#13AEA8]" />
          </div>

          <h1 className="text-xl font-semibold text-white">
            No Products Yet
          </h1>

          <p className="text-zinc-500 text-sm mt-2">
            Add products to track their warranty expiry dates.
          </p>
        </div>
      </div>
    </div>
  );

  const noExpiring = (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <CalendarClock size={32} className="text-zinc-600 mb-3" />

      <h3 className="text-white font-medium text-sm">
        No Upcoming Expiries
      </h3>

      <p className="text-zinc-500 text-xs mt-1">
        No warranties are expiring in the next 30 days.
      </p>
    </div>
  );

  return (
    <div className="bg-[#0B121D] border border-zinc-800 rounded-xl p-4">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
        <h2 className="text-white text-lg font-semibold">
          Expiring Soon
        </h2>

        {expiringSoon.length > 0 && (
          <span className="text-[#E07D00] bg-[#2a1700] border border-[#57370B] rounded-lg px-2.5 py-1 text-xs font-medium">
            {expiringSoon.length} {expiringSoon.length === 1 ? "Policy" : "Policies"}
          </span>
        )}
      </div>

      <div>
        {productList.length === 0 ? (
          empty
        ) : expiringSoon.length === 0 ? (
          noExpiring
        ) : (
          expiringSoon.slice(0, 5).map((value) => (
            <div
              key={value._id}
              className="flex items-center gap-3 py-3 border-b border-zinc-800 last:border-b-0"
            >
              <div className="w-12 h-12 shrink-0 bg-zinc-800 rounded-lg overflow-hidden">
                <img
                  src={product}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white text-sm font-medium truncate">
                  {value.productName || "Untitled Product"}
                </h3>

                <p className="text-zinc-500 text-xs mt-1 truncate">
                  {value.category || "Uncategorized"}
                </p>
              </div>

              <div className="text-[#e07b00] bg-[#2a1700] text-xs font-medium border border-[#57370B] px-3 py-1 rounded-lg text-center shrink-0">
                <p>Expires in</p>

                <p className="text-sm">
                  {value.daysLeft} days
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ExpiringSoon;
