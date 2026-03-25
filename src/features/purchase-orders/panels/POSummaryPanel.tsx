import POSummaryCard from "../components/POSummaryCard";

const POSummaryPanel = () => {
    return(
        <div className="grid grid-cols-3 gap-6">
            <POSummaryCard title="Pending Orders" value={1} sub="AED 24,500 total" highlightColor="text-[#D18C15]" />
            <POSummaryCard title="This Month" value="AED 132,700" sub="5 orders" highlightColor="white" />
            <POSummaryCard title="Active Suppliers" value={4} sub="Companies" highlightColor="text-[#3D6EF5]" />
        </div>
    )
}

export default POSummaryPanel;