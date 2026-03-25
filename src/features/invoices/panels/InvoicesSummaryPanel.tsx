import InvoicesSummaryCard from "../components/InvoicesSummaryCard";

const InvoicesSummaryPanel = () => {
    return(
        <div className="grid grid-cols-4 gap-6">
            <InvoicesSummaryCard title="Total Invoices" value={8} highlightColor="text-white" />
            <InvoicesSummaryCard title="Total Sales" value="AED 100,720" highlightColor="white" />
            <InvoicesSummaryCard title="Total Profit" value="AED 31,130" highlightColor="text-[#29A356]" />
            <InvoicesSummaryCard title="Profit Margin" value="30.9%" highlightColor="text-[#3D6EF5]" />
        </div>
    )
}

export default InvoicesSummaryPanel;