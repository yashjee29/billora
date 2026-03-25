import { useMemo } from "react";

type SalesProfitPoint = {
  name: string;
  sales: number;
  profit: number;
};

export function useOwnerDashboard() {
  const kpis = useMemo(
    () => [
      { title: "Total Sales Today", value: "AED 28,450", change: "12.5%", positive: true },
      { title: "Total Profit Today", value: "AED 9,240", change: "8.3%", positive: true },
      { title: "Low Stock Count", value: "23 Items", change: "5.2%", positive: false },
      { title: "Pending Deliveries", value: "12 Orders" },
    ],
    []
  );

  const lowStockItems = useMemo(
    () => [
      { name: "Shadal 50mm", sku: "C/SHD-001", units: 12, min: 50 },
      { name: "Spigot Glass", sku: "C/SPG-003", units: 8, min: 30 },
      { name: "Handrail Bracket", sku: "C/HRL-012", units: 5, min: 25 },
      { name: "Glass Clamp", sku: "C/CLP-007", units: 18, min: 40 },
      { name: "Spacer 10mm", sku: "C/SPC-002", units: 22, min: 60 },
    ],
    []
  );

  const stores = useMemo(
    () => [
      { name: "Dubai Main Store", sales: "AED 145,200", orders: 234, growth: 12.5 },
      { name: "Abu Dhabi Branch", sales: "AED 98,400", orders: 156, growth: 8.2 },
      { name: "Sharjah Outlet", sales: "AED 67,800", orders: 98, growth: -2.4 },
      { name: "Ajman Store", sales: "AED 54,300", orders: 82, growth: 4.6 },
      { name: "Ras Al Khaimah Branch", sales: "AED 39,750", orders: 61, growth: -1.8 },
    ],
    []
  );

  const recentInvoices = useMemo(
    () => [
      { name: "Al Futtaim Trading", id: "INV-2024-001", date: "Today", amount: "AED 15,420", status: "paid" as const },
      { name: "Emirates Glass LLC", id: "INV-2024-002", date: "Today", amount: "AED 8,750", status: "pending" as const },
      { name: "Dubai Steel Works", id: "INV-2024-003", date: "Yesterday", amount: "AED 23,100", status: "paid" as const },
      { name: "Sharjah Metals", id: "INV-2024-004", date: "Yesterday", amount: "AED 6,890", status: "paid" as const },
      { name: "Abu Dhabi Fixtures", id: "INV-2024-005", date: "2 days ago", amount: "AED 12,340", status: "overdue" as const },
    ],
    []
  );

  const chartData = useMemo<SalesProfitPoint[]>(
    () => [
      { name: "Mon", sales: 12000, profit: 5000 },
      { name: "Tue", sales: 15000, profit: 5500 },
      { name: "Wed", sales: 18000, profit: 6400 },
      { name: "Thu", sales: 15000, profit: 5000 },
      { name: "Fri", sales: 23000, profit: 8200 },
      { name: "Sat", sales: 28500, profit: 9800 },
      { name: "Sun", sales: 19500, profit: 6700 },
    ],
    []
  );

  const chartYAxisTicks = useMemo(() => [0, 8000, 15000, 23000, 30000], []);

  return {
    kpis,
    lowStockItems,
    stores,
    recentInvoices,
    chartData,
    chartYAxisTicks,
  };
}
