const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;

  const sales = payload.find((p: any) => p.dataKey === "sales");
  const profit = payload.find((p: any) => p.dataKey === "profit");

  return (
    <div
      className="
        bg-[#171717]
        border border-white/10
        rounded-xl
        px-4 py-3
        shadow-xl
      "
    >
      <p className="text-sm text-white mb-2 font-medium">
        {label}
      </p>

      <div className="space-y-1 text-sm">
        <div className="flex items-center justify-between gap-6">
          <span className="text-green-400">Profit</span>
          <span className="text-white font-medium">
            AED {profit?.value.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-6">
          <span className="text-blue-400">Sales</span>
          <span className="text-white font-medium">
            AED {sales?.value.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CustomTooltip;