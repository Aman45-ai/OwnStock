
import React from "react";

const WelcomeSection = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-[#F5B942] text-sm font-medium mb-2">
          SHOPKEEPER PANEL
        </p>

        <h1 className="text-2xl md:text-3xl font-semibold">
          Welcome back, Shopkeeper!
        </h1>

        <p className="text-[#A6A39C] text-sm mt-2">
          Here's what's happening with your store today.
        </p>
      </div>

      <div className="bg-[#1D190F] border border-[#302719] rounded-xl px-4 py-3">
        <p className="text-xs text-[#A6A39C]">Today's overview</p>
        <p className="text-[#F5B942] font-semibold mt-1">
          Store Dashboard
        </p>
      </div>
    </div>
  );
};

export default WelcomeSection;
