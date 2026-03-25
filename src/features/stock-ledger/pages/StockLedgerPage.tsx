import LedgerHeader from "../panels/LedgerHeader";
import LedgerFilters from "../panels/LedgerFilters";
import LedgerTable from "../panels/LedgerTable";
import { useStockLedger } from "../hooks/useStockLedger";

const StockLedgerPage = () => {
    const {
        totalEntries,
        filteredEntries,
        search,
        setSearch,
        movementType,
        setMovementType,
        dateFrom,
        setDateFrom,
        dateTo,
        setDateTo,
    } = useStockLedger();

    return(
        <div className="space-y-6">
            <LedgerHeader />
            <LedgerFilters
                search={search}
                onSearchChange={setSearch}
                movementType={movementType}
                onMovementTypeChange={setMovementType}
                dateFrom={dateFrom}
                onDateFromChange={setDateFrom}
                dateTo={dateTo}
                onDateToChange={setDateTo}
            />
            <LedgerTable data={filteredEntries} totalEntries={totalEntries} />
        </div>
    )
}

export default StockLedgerPage;