import SummaryHeaders from "../panels/SummaryHeaders";
import SummaryFilters from "../panels/SummaryFilters";
import SummaryTable from "../panels/SummaryTable";
import { useStockSummary } from "../hooks/useStockSummary";

const StockSummaryPage = () => {
    const { items, filteredItems, search, setSearch } = useStockSummary();

    return(
        <div className="space-y-6">
            <SummaryHeaders />
            <SummaryFilters search={search} onSearchChange={setSearch} />
            <SummaryTable data={filteredItems} totalItems={items.length} />
        </div>
    )
}

export default StockSummaryPage;