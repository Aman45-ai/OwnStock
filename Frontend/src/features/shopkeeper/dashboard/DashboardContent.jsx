import WelcomeSection from "./dashboardComponent/WelcomeSection";
import StatsCards from "./dashboardComponent/StatsCards";
import QuickActions from "./dashboardComponent/QuickActions";
import InventoryOverview from "./dashboardComponent/InventoryOverview";
import RecentSales from "./dashboardComponent/RecentSales";
import LowStock from "./dashboardComponent/LowStocks";

const DashboardContent = () => {
  return (
    <div className="min-h-screen bg-[#100E08] text-[#E8E4DA] p-5 md:p-8 space-y-7">
      <WelcomeSection />
      <StatsCards />
      <QuickActions />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <InventoryOverview />
        <LowStock />
      </div>

      <RecentSales />
    </div>
  );
};

export default DashboardContent;
