import KPICards from "../components/KPICards";
import LowStockPanel from "../panels/LowStockPanel";
import RecentInvoicePanel from "../panels/RecentInvoicePanel";
import StoreCardPanel from "../panels/StoreCardPanel";
import SalesProfitChart from "../components/SalesProfitChart";
import { AlertTriangle, TrendingUp, Truck, Wallet } from "lucide-react";
import { useOwnerDashboard } from "../hooks/useOwnerDashboard";

const OwnerDashboard = () => {
    const { kpis, lowStockItems, recentInvoices, stores, chartData, chartYAxisTicks } = useOwnerDashboard();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                <p className="text-[#878787] font-semibold mt-1">Welcome back, here's your business overview</p>
            </div>

            <div className="grid grid-cols-4 gap-6">
                <KPICards 
                    title={kpis[0].title}
                    value={kpis[0].value}
                    change={kpis[0].change}
                    positive={kpis[0].positive}
                    icon={<Wallet size={24} className="text-blue-500" />}
                />
                <KPICards 
                    title={kpis[1].title}
                    value={kpis[1].value}
                    change={kpis[1].change}
                    positive={kpis[1].positive}
                    icon={<TrendingUp size={24} className="text-green-500" />}
                />
                <KPICards 
                    title={kpis[2].title}
                    value={kpis[2].value}
                    change={kpis[2].change}
                    positive={kpis[2].positive}
                    icon={<AlertTriangle size={24} className="text-yellow-500" />}
                />
                <KPICards 
                    title={kpis[3].title}
                    value={kpis[3].value}
                    icon={<Truck size={24} className="text-blue-500" />}
                />
            </div>

            {/* Charts + Alerts */}
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 h-full">
                    <SalesProfitChart data={chartData} yAxisTicks={chartYAxisTicks} />
                </div>

                {/* Low Stock Alerts */}
                <LowStockPanel items={lowStockItems}/>
            </div>

            {/* Recent Invoice + Store Performance */}
            <div className="grid grid-cols-2 gap-6">
                <RecentInvoicePanel items={recentInvoices}/>
                <StoreCardPanel stores={stores} />
            </div>
        </div>
    )
}
export default OwnerDashboard;