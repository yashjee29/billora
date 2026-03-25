import { useMemo } from "react";

export type SalesOverviewPoint = {
  name: string;
  sales: number;
};

export type ProfitTrendPoint = {
  month: string;
  profit: number;
};

export type StorePerformancePoint = {
  name: string;
  value: number;
};

export type TopSellingProduct = {
  name: string;
  value: number;
};

export function useReports() {
  const salesOverviewData = useMemo<SalesOverviewPoint[]>(
    () => [
      { name: "Week 1", sales: 320000 },
      { name: "Week 2", sales: 350000 },
      { name: "Week 3", sales: 330000 },
      { name: "Week 4", sales: 420000 },
    ],
    []
  );

  const salesOverviewYTicks = useMemo(() => [0, 150000, 300000, 450000, 600000], []);

  const profitTrendsData = useMemo<ProfitTrendPoint[]>(
    () => [
      { month: "Jul", profit: 120000 },
      { month: "Aug", profit: 150000 },
      { month: "Sep", profit: 140000 },
      { month: "Oct", profit: 170000 },
      { month: "Nov", profit: 190000 },
      { month: "Dec", profit: 210000 },
    ],
    []
  );

  const storePerformanceData = useMemo<StorePerformancePoint[]>(
    () => [
      { name: "Dubai Main", value: 45 },
      { name: "Abu Dhabi", value: 30 },
      { name: "Sharjah", value: 25 },
    ],
    []
  );

  const topSellingProducts = useMemo<TopSellingProduct[]>(
    () => [
      { name: "Spigot Round Base", value: 45600 },
      { name: "Glass Clamp D-Shape", value: 38200 },
      { name: "Handrail Round 38mm", value: 32100 },
      { name: "Shadal 50mm", value: 28900 },
      { name: "End Cap Flat", value: 24500 },
    ],
    []
  );

  return {
    salesOverviewData,
    salesOverviewYTicks,
    profitTrendsData,
    storePerformanceData,
    topSellingProducts,
  };
}
