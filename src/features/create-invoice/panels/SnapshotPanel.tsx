import Panel from "../components/Panel";

type Props = {
  invoiceNo: string;
  customerName: string;
  store: string;
  issueDate: string;
  dueDate: string;
  canSubmit: boolean;
  onSubmit: () => void;
};

function storeLabel(store: string) {
  if (store === "dubai_main") return "Dubai Main";
  if (store === "abu_dhabi") return "Abu Dhabi";
  return "Sharjah";
}

export default function SnapshotPanel({
  invoiceNo,
  customerName,
  store,
  issueDate,
  dueDate,
  canSubmit,
  onSubmit,
}: Props) {
  return (
    <Panel>
      <div className="text-lg font-semibold text-white mb-4">Invoice Snapshot</div>
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <div className="text-white/60">Invoice No</div>
          <div className="text-white/80 font-medium">{invoiceNo || "—"}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Customer</div>
          <div className="text-white/80 font-medium truncate max-w-45">{customerName || "—"}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Store</div>
          <div className="text-white/80 font-medium">{storeLabel(store)}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Issue</div>
          <div className="text-white/80 font-medium">{issueDate}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Due</div>
          <div className="text-white/80 font-medium">{dueDate}</div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={
            "flex-1 px-4 h-11 rounded-xl text-sm transition " +
            (canSubmit ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
          }
        >
          Create
        </button>
      </div>

      <div className="mt-4 text-xs text-white/40">This screen is UI-only right now. Wire it to your API when backend endpoints are ready.</div>
    </Panel>
  );
}
