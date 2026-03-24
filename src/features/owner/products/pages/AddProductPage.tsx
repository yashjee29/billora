import type { ReactNode } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Barcode,
  Box,
  Building2,
  CheckCircle2,
  DollarSign,
  Hash,
  Layers,
  Package,
  Percent,
  RefreshCw,
} from "lucide-react";
import SelectInput from "../components/SelectInput";
import { useAddProductForm, type Status } from "../hooks/useAddProductForm";
import { type Product } from "../../types/product.type";

const inputBase =
  "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15";

const labelBase = "text-sm text-white/70 font-medium";

function Panel({ title, subtitle, icon, children }: { title: string; subtitle?: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">{icon}</div>
        <div>
          <div className="text-lg font-semibold text-white">{title}</div>
          {subtitle ? <div className="text-sm text-white/50">{subtitle}</div> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

function money(value: number) {
  const safe = Number.isFinite(value) ? value : 0;
  return `AED ${safe.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function AddProductPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const editingProduct = (location.state as { product?: Product } | null)?.product;
  const isEditMode = Boolean(id);

  const {
    banner,
    isSaving,
    codeSuffix,
    name,
    category,
    status,
    salePriceRaw,
    costPriceRaw,
    openingStockRaw,
    reorderLevelRaw,
    store,
    unit,
    code,
    salePrice,
    costPrice,
    openingStock,
    reorderLevel,
    grossProfit,
    marginPct,
    markupPct,
    inventoryValue,
    canSave,
    categorySelectOptions,
    statusSelectOptions,
    unitSelectOptions,
    storeSelectOptions,
    setName,
    setCategory,
    setStatus,
    setSalePriceRaw,
    setCostPriceRaw,
    setOpeningStockRaw,
    setReorderLevelRaw,
    setStore,
    setUnit,
    handleCodeSuffixChange,
    regenerateCode,
    onSave,
  } = useAddProductForm({
    productId: id,
    initialProduct: editingProduct,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">{isEditMode ? "Edit Product" : "Add Product"}</h1>
          <p className="text-[#878787] font-semibold mt-1">Create a product with pricing, inventory, and a live profitability preview</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <Link
            to="/owner/products"
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <Package size={18} />
            Products
          </Link>

          <button
            onClick={onSave}
            disabled={!canSave}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
              (canSave ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
            }
          >
            <CheckCircle2 size={18} />
            {isSaving ? "Saving..." : isEditMode ? "Update Product" : "Save Product"}
          </button>
        </div>
      </div>

      {banner && (
        <div className="bg-[#141414] border border-white/5 rounded-2xl px-5 py-4">
          <div className="text-sm text-white/80">{banner.text}</div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Panel
            title="Product Identity"
            subtitle="Core details used across invoices, stock, and reporting"
            icon={<Box className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>Product Name</div>
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputBase} placeholder="e.g., Shadal 50mm" />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Category</div>
                <SelectInput value={category} onChange={setCategory} options={categorySelectOptions} className="w-full" placeholder="Select category" />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Product Code</div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 flex items-center">
                    <Barcode className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                    <span className="absolute left-11 text-sm text-white/70 select-none">C/</span>
                    <input
                      value={codeSuffix}
                      onChange={(e) => handleCodeSuffixChange(e.target.value)}
                      className={inputBase + " pl-16"}
                      placeholder="Enter digits"
                      inputMode="numeric"
                      disabled={isEditMode}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={regenerateCode}
                    disabled={isEditMode}
                    className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center"
                    aria-label="Regenerate code"
                  >
                    <RefreshCw size={18} className="text-white/70" />
                  </button>
                </div>
                {isEditMode ? <div className="text-xs text-white/40">Product code cannot be changed in edit mode.</div> : null}
                <div className="text-xs text-white/40">Tip: prefix is fixed to C/ and only digits are allowed after slash.</div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Status</div>
                <SelectInput value={status} onChange={(value) => setStatus(value as Status)} options={statusSelectOptions} className="w-full" placeholder="Select status" />
              </div>
            </div>
          </Panel>

          <Panel
            title="Pricing"
            subtitle="Sale and cost prices drive profit, margin, and inventory valuation"
            icon={<DollarSign className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>Sale Price (AED)</div>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={salePriceRaw}
                    onChange={(e) => setSalePriceRaw(e.target.value)}
                    className={inputBase + " pl-11"}
                    inputMode="decimal"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Cost Price (AED)</div>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    value={costPriceRaw}
                    onChange={(e) => setCostPriceRaw(e.target.value)}
                    className={inputBase + " pl-11"}
                    inputMode="decimal"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="text-sm text-white/60">Gross Profit</div>
                <div className="text-xl font-bold text-white mt-1">{money(grossProfit)}</div>
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-white/60">Margin / Markup</div>
                  <Percent size={16} className="text-white/40" />
                </div>
                <div className="text-sm text-white/80 mt-2">
                  Margin: <span className="font-semibold">{marginPct.toFixed(1)}%</span>
                </div>
                <div className="text-sm text-white/80 mt-1">
                  Markup: <span className="font-semibold">{markupPct.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </Panel>

          <Panel
            title="Inventory"
            subtitle="Set opening stock and reorder level for better low-stock monitoring"
            icon={<Layers className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>Opening Stock</div>
                <input
                  value={openingStockRaw}
                  onChange={(e) => setOpeningStockRaw(e.target.value)}
                  className={inputBase}
                  inputMode="numeric"
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Reorder Level</div>
                <input
                  value={reorderLevelRaw}
                  onChange={(e) => setReorderLevelRaw(e.target.value)}
                  className={inputBase}
                  inputMode="numeric"
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Unit</div>
                <SelectInput value={unit} onChange={setUnit} options={unitSelectOptions} className="w-full" placeholder="Select unit" />
              </div>

              <div className="space-y-2 col-span-2">
                <div className={labelBase}>
                  <span className="inline-flex items-center gap-2">
                    <Building2 size={16} className="text-white/40" /> Store
                  </span>
                </div>
                <SelectInput value={store} onChange={setStore} options={storeSelectOptions} className="w-full" placeholder="Select store" />
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="text-sm text-white/60">Inventory Value</div>
                <div className="text-xl font-bold text-white mt-1">{money(inventoryValue)}</div>
                <div className="text-xs text-white/40 mt-1">Opening stock × cost price</div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Live Preview</div>
              <div className="text-sm text-white/50 mt-1">Quick snapshot of how this product will appear in lists</div>

              <div className="mt-5 bg-black/30 border border-white/5 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-white font-semibold truncate">{name.trim() || "New Product"}</div>
                    <div className="text-sm text-white/50 truncate">{category || "Uncategorized"}</div>
                  </div>
                  <div className={
                    "px-3 py-1 rounded-full text-xs border " +
                    (status === "active" ? "bg-white/10 border-white/10 text-white" : "bg-black/20 border-white/5 text-white/60")
                  }>
                    {status}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Code</div>
                      <div className="text-sm text-white font-semibold mt-1 truncate">{codeSuffix ? code : "—"}</div>
                  </div>
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Sale</div>
                    <div className="text-sm text-white font-semibold mt-1">{money(salePrice)}</div>
                  </div>
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Cost</div>
                    <div className="text-sm text-white font-semibold mt-1">{money(costPrice)}</div>
                  </div>
                  <div className="bg-[#171717] border border-white/5 rounded-2xl p-4">
                    <div className="text-xs text-white/50">Margin</div>
                    <div className="text-sm text-white font-semibold mt-1">{marginPct.toFixed(1)}%</div>
                  </div>
                </div>

                <div className="mt-4 text-sm text-white/60">
                  Stock: <span className="text-white font-semibold">{openingStock}</span> {unit}
                  {reorderLevel > 0 ? (
                    <span className="text-white/40"> • Reorder at {reorderLevel}</span>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 text-xs text-white/40">
                UI-only mock. Hook this up to your backend when product endpoints are ready.
              </div>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Checks</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Has name</div>
                  <div className={name.trim() ? "text-white" : "text-white/40"}>{name.trim() ? "Yes" : "No"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Has code</div>
                  <div className={codeSuffix.trim() ? "text-white" : "text-white/40"}>{codeSuffix.trim() ? "Yes" : "No"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Pricing valid</div>
                  <div className={salePrice >= 0 && costPrice >= 0 ? "text-white" : "text-white/40"}>{salePrice >= 0 && costPrice >= 0 ? "Yes" : "No"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
