import { Upload, Plus, Download } from "lucide-react";
import { Link } from "react-router-dom";

const LedgerHeader = () => {
    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Stock Ledger
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Track all stock movements across stores
                </p>
            </div>

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all">
                    <Download size={16} />
                    Export CSV
                </button>
                <button className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all">
                    <Upload size={16} />
                    Import CSV
                </button>

                <Link to="/owner/stock-ledger/add" className="flex items-center gap-2 bg-white/90 text-black hover:bg-white/50 px-4 py-2 rounded-xl text-base transition-all">
                    <Plus size={20} />
                    Add Entry
                </Link>
            </div>
        </div>
    )
}

export default LedgerHeader;