import { type Invoice } from "../../types/invoices.type";
import { FileText, CalendarDays, Eye, Printer } from "lucide-react";

interface Props {
  invoice: Invoice;
}

export default function InvoiceRow({ invoice }: Props) {
  const statusStyles = {
    paid: "bg-green-500/10 text-green-400",
    pending: "bg-yellow-500/10 text-yellow-400",
    overdue: "bg-red-500/10 text-red-400",
  };

  return (
    <div
      className="
        grid
        grid-cols-[1.4fr_2.2fr_1.2fr_1.3fr_1.2fr_1.2fr_1fr_0.8fr]
        items-center
        px-6 py-5
        border-b border-white/5
        hover:bg-white/5
        transition
      "
    >

      {/* Invoice No */}
      <div className="flex items-center gap-4 pr-4">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <FileText size={18} className="text-white/60" />
        </div>
        <span className="text-[#878787] font-medium cursor-pointer">
          {invoice.invoiceNo}
        </span>
      </div>

      {/* Customer */}
      <div className="font-semibold text-white truncate pl-4">
        {invoice.customer}
      </div>

      {/* Total */}
      <div className="text-right font-semibold tabular-nums pr-4">
        {invoice.total.toLocaleString("en-AE")}
      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-white/60 pl-4">
        <CalendarDays size={16} />
        {invoice.date}
      </div>

      {/* Store */}
      <div>
        <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs">
          {invoice.store}
        </span>
      </div>

      {/* Profit */}
      <div className="text-right font-semibold text-green-400 tabular-nums pr-4">
        {invoice.profit.toLocaleString("en-AE")}
      </div>

      {/* Status */}
      <div className="pl-4">
        <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[invoice.status]}`}>
          {invoice.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4 text-white/60">
        <Eye size={18} className="hover:text-white cursor-pointer transition" />
        <Printer size={18} className="hover:text-white cursor-pointer transition" />
      </div>

    </div>
  );
}