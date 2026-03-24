import ReportsHeader from "../panels/ReportsHeader";
import ChartCard from "../components/ChartCard";
import SalesOverviewChart from "../panels/SalesOverviewChart";
import ProfitTrendsChart from "../panels/ProfitTrendsChart";
import TopSellingProducts from "../panels/TopSellingProducts";
import StorePerformanceChart from "../panels/StorePerformanceChart";
import { BarChart3, TrendingUp, Box, Building } from "lucide-react";
import { useReports } from "../hooks/useReports";

export default function ReportsPage() {
  const {
    salesOverviewData,
    salesOverviewYTicks,
    profitTrendsData,
    storePerformanceData,
    topSellingProducts,
  } = useReports();

  return (
    <div className="space-y-6">

      <ReportsHeader />

      <div className="grid grid-cols-2 gap-6">
        <ChartCard
          title="Sales Overview"
          icon={<BarChart3 size={20} className="text-[#3D6EF5]" />}
        >
          <SalesOverviewChart data={salesOverviewData} yTicks={salesOverviewYTicks} />
        </ChartCard>

        <ChartCard title="Profit Trends" icon={<TrendingUp size={20} className="text-green-400" />}>
          <ProfitTrendsChart data={profitTrendsData} />
        </ChartCard>

        <ChartCard title="Top Selling Products" icon={<Box size={20} className="text-blue-400" />}>
          <TopSellingProducts products={topSellingProducts} />
        </ChartCard>

        <ChartCard title="Store Performance" icon={<Building size={20} className="text-yellow-400" />}>
          <StorePerformanceChart data={storePerformanceData} />
        </ChartCard>
      </div>

    </div>
  );
}