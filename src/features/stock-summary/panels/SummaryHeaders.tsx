import SummaryCard from "../components/SummaryCard";

const LedgerHeader = () => {
    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Stock Summary
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Current inventory levels and values
                </p>
            </div>

            <div className="flex items-center gap-3 text-center">
                <SummaryCard title="Total Stock Value" value="AED 84,443" color="text-white" />
                <SummaryCard title="Low Stock Items" value="5" color="text-[#D18C15]" />
            </div>
        </div>
    )
}

export default LedgerHeader;