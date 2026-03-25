import InvoicesHeader from "../panels/InvoicesHeaders";
import InvoicesSummaryPanel from "../panels/InvoicesSummaryPanel";
import InvoicesFilters from "../panels/InvoicesFilters";
import InvoicesTable from "../panels/InvoicesTable";
import { useInvoices } from "../hooks/useInvoices";

const InvoicesPage = () => {
    const {
        invoices,
        filteredInvoices,
        storeOptions,
        statusOptions,
        search,
        setSearch,
        storeFilter,
        setStoreFilter,
        statusFilter,
        setStatusFilter,
        dateFrom,
        setDateFrom,
        dateTo,
        setDateTo,
    } = useInvoices();

    return(
        <div className="space-y-6">
            <InvoicesHeader />
            <InvoicesSummaryPanel />
            <InvoicesFilters
                search={search}
                onSearchChange={setSearch}
                storeType={storeFilter}
                onStoreTypeChange={setStoreFilter}
                statusType={statusFilter}
                onStatusTypeChange={setStatusFilter}
                storeOptions={storeOptions}
                statusOptions={statusOptions}
                dateFrom={dateFrom}
                onDateFromChange={setDateFrom}
                dateTo={dateTo}
                onDateToChange={setDateTo}
            />
            <InvoicesTable data={filteredInvoices} totalInvoices={invoices.length} />
        </div>
    )
}

export default InvoicesPage;