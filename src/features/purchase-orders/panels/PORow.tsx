import { type PurchaseOrder } from "../../types/po.type";
import { Eye, Building2 } from "lucide-react";

interface Props {
  order: PurchaseOrder;
  onViewOrder: (orderId: string) => void;
}

export default function PORow({ order, onViewOrder }: Props) {
  const statusColor =
    order.status === "pending"
      ? "bg-yellow-500/10 text-yellow-400"
      : "bg-green-500/10 text-green-400";

  return (
    <div
      className="
        grid
        grid-cols-[1.2fr_2fr_1.8fr_0.8fr_1.2fr_1.2fr_1fr_0.8fr]
        items-center
        px-6 py-5
        border-b border-white/5
        hover:bg-white/5
        transition
      "
    >

      {/* PO Number */}
      <div className="text-[#878787] font-medium cursor-pointer">
        {order.poNumber}
      </div>

      {/* Supplier WITH ICON */}
      <div className="flex items-center gap-4">

        <div className="
          w-10 h-10
          rounded-xl
          bg-black
          border border-none
          flex items-center justify-center
          shrink-0
        ">
          <Building2 size={20} className="text-white/60" />
        </div>

        <span className="font-medium text-white truncate">
          {order.supplier}
        </span>

      </div>

      {/* Products */}
      <div className="text-white/60 text-sm truncate">
        {order.products.join(" / ")}
      </div>

      {/* Items */}
      <div className="text-right font-semibold">
        {order.items}
      </div>

      {/* Total */}
      <div className="text-right font-semibold pr-5">
        {order.total.toLocaleString("en-AE")}
      </div>

      {/* Expected */}
      <div className="text-white/60 pl-5">
        {order.expected}
      </div>

      {/* Status */}
      <div>
        <span className={`px-3 py-1 rounded-full text-xs ${statusColor}`}>
          {order.status}
        </span>
      </div>

      {/* Actions */}
      <button type="button" onClick={() => onViewOrder(order.id)} className="flex items-center justify-center text-white/60 hover:text-white cursor-pointer">
        <Eye size={18} />
      </button>

    </div>
  );
}