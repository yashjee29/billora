import OrderHeaders from "../panels/POHeaders";
import POSummaryPanel from "../panels/POSummaryPanel";
import POFilters from "../panels/POFilters";
import POTable from "../panels/POTable";
import { usePurchaseOrders } from "../hooks/usePurchaseOrders";

const PurchaseOrdersPage = () => {
    const {
        orders,
        filteredOrders,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        selectedOrder,
        viewOrder,
        clearViewedOrder,
    } = usePurchaseOrders();

    return(
        <div className="space-y-6">
            <OrderHeaders />
            <POSummaryPanel />
            <POFilters
                search={search}
                onSearchChange={setSearch}
                activeFilter={statusFilter}
                onFilterChange={setStatusFilter}
            />

            {selectedOrder ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm text-white/50">Viewing Order</p>
                            <h3 className="text-lg font-semibold text-white mt-1">{selectedOrder.poNumber} - {selectedOrder.supplier}</h3>
                        </div>
                        <button onClick={clearViewedOrder} className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/70 hover:text-white transition cursor-pointer">Close</button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                        <div className="text-white/70">Status: <span className="text-white font-medium capitalize">{selectedOrder.status}</span></div>
                        <div className="text-white/70">Expected: <span className="text-white font-medium">{selectedOrder.expected}</span></div>
                        <div className="text-white/70">Items: <span className="text-white font-medium">{selectedOrder.items}</span></div>
                        <div className="text-white/70">Total: <span className="text-white font-medium">AED {selectedOrder.total.toLocaleString("en-AE")}</span></div>
                        <div className="col-span-2 text-white/70">Products: <span className="text-white font-medium">{selectedOrder.products.join(" / ")}</span></div>
                    </div>
                </div>
            ) : null}

            <POTable data={filteredOrders} totalOrders={orders.length} onViewOrder={viewOrder} />
        </div>
    )
}

export default PurchaseOrdersPage;