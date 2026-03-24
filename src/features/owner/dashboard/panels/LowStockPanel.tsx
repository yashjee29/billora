import { AlertTriangle } from "lucide-react";
import LowStockItem from "../components/LowStockItem";

interface Item{
    name: string;
    sku: string;
    units: number;
    min : number;
}

interface Props{
    items: Item[];
}

const LowStockPanel = ({items}: Props) => {
    return (
        <div className="
            bg-[#141414]
            border border-white/5
            rounded-2xl
            p-6
            min-h-[420px]
            max-h-[520px]
            flex flex-col
        ">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <AlertTriangle size={20} className="text-yellow-500" />
                <h3 className="text-lg font-semibold text-white">
                    Low Stock Alerts
                </h3>
            </div>

            {/* Body */}
            <div className="space-y-4 overflow-y-auto pr-2 hide-scrollbar overscroll-contain">
                {items.map((item, index) => (
                    <LowStockItem key={index} {...item}/>
                ))}
            </div>
        </div>
    )
}

export default LowStockPanel;