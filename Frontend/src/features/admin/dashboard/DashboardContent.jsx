
import React from "react";
import StatsCards from "./dashboardComponent/StatsCards";
import PlatformOverview from "./dashboardComponent/PlatformOverview";
import ShopkeeperOverview from "./dashboardComponent/ShopkeeperOverview";
import IndividualOverview from "./dashboardComponent/IndividualOverview";
import RecentActivity from "./dashboardComponent/RecentActivity";

const DashboardContent = () => {
  return (
    <div className="p-5 md:p-8">
      <div className="mb-8">
        <p className="text-sm text-[#8B9CF7] font-medium mb-2">
          OWNSTOCK ADMINISTRATION
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Admin Dashboard
        </h1>

        <p className="text-sm text-[#8B91A3] mt-2">
          Monitor users, inventory and platform activity.
        </p>
      </div>

      <StatsCards />

      <PlatformOverview />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-8">
        <ShopkeeperOverview />
        <IndividualOverview />
      </div>

      <RecentActivity />
    </div>
  );
};

export default DashboardContent;
