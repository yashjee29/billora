import { useMemo, useState } from "react";
import { products } from "../../data/mockProductData";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

type Banner = null | { type: "success" | "error"; text: string };

type POStatus = "draft" | "pending" | "received";

type LineItem = {
  id: string;
  productCode: string;
  quantity: number;
  unitCost: number;
};

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function generatePONumber() {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(1 + Math.random() * 999)).padStart(3, "0");
  return `PO-${year}-${seq}`;
}

function findProduct(code: string) {
  return products.find((p) => p.code === code) ?? null;
}

export function useCreatePurchaseOrderForm() {
  const { formatProductCode, findProductByCode } = useProductCodeLookup();

  const supplierOptions = useMemo(
    () => [
      "Al Rais Glass Trading",
      "Emirates Steel Co.",
      "Dubai Metal Works",
      "Sharjah Glass LLC",
      "Gulf Aluminium Supplies",
      "Modern Building Materials",
      "National Hardware Trading",
    ],
    []
  );

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [poNumber, setPoNumber] = useState(generatePONumber());
  const [status, setStatus] = useState<POStatus>("draft");
  const [supplier, setSupplier] = useState(supplierOptions[0] ?? "");
  const [createdDate, setCreatedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [expectedDate, setExpectedDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().slice(0, 10);
  });

  const [deliverToStore, setDeliverToStore] = useState("dubai_main");
  const [paymentTerms, setPaymentTerms] = useState("Net 14");
  const [note, setNote] = useState("");

  const [shippingFee, setShippingFee] = useState<number>(0);
  const [vatRate, setVatRate] = useState<number>(5);

  const [lines, setLines] = useState<LineItem[]>([
    {
      id: createId(),
      productCode: products[0]?.code ?? "",
      quantity: 1,
      unitCost: products[0]?.costPrice ?? 0,
    },
  ]);

  function addLine() {
    const product = products[0];
    setLines((prev) => [
      ...prev,
      {
        id: createId(),
        productCode: product?.code ?? "",
        quantity: 1,
        unitCost: product?.costPrice ?? 0,
      },
    ]);
  }

  function removeLine(id: string) {
    setLines((prev) => (prev.length <= 1 ? prev : prev.filter((line) => line.id !== id)));
  }

  function updateLine(id: string, patch: Partial<LineItem>) {
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  }

  function typeLineProductCodeSuffix(id: string, rawSuffix: string) {
    const productCode = formatProductCode(rawSuffix);
    const product = findProductByCode(productCode);

    if (!productCode || !product) {
      updateLine(id, { productCode, unitCost: 0 });
      return;
    }

    updateLine(id, { productCode, unitCost: product.costPrice });
  }

  function regeneratePONumber() {
    setPoNumber(generatePONumber());
  }

  const computed = useMemo(() => {
    const resolved = lines.map((line) => {
      const product = findProduct(line.productCode);
      const qty = clampNumber(line.quantity, 0, 1_000_000);
      const unitCost = clampNumber(line.unitCost, 0, 1_000_000_000);
      const lineTotal = qty * unitCost;
      return { ...line, qty, unitCost, lineTotal, product };
    });

    const itemsCount = resolved.reduce((acc, line) => acc + line.qty, 0);
    const subtotal = resolved.reduce((acc, line) => acc + line.lineTotal, 0);
    const vat = (subtotal * clampNumber(vatRate, 0, 100)) / 100;
    const shipping = clampNumber(shippingFee, 0, 1_000_000_000);
    const total = subtotal + vat + shipping;

    const validLines = resolved.filter((line) => line.product && line.qty > 0);

    return { resolved, itemsCount, subtotal, vat, shipping, total, validLineCount: validLines.length };
  }, [lines, vatRate, shippingFee]);

  const canSave = useMemo(() => {
    if (isSaving) return false;
    if (!poNumber.trim()) return false;
    if (!supplier.trim()) return false;
    if (computed.validLineCount <= 0) return false;
    return true;
  }, [isSaving, poNumber, supplier, computed.validLineCount]);

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({ type: "error", text: "Add supplier and at least one product line with quantity." });
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSaving(false);
    setStatus("pending");
    setBanner({ type: "success", text: "Purchase order created (mock)." });
  }

  return {
    products,
    supplierOptions,
    banner,
    isSaving,
    poNumber,
    setPoNumber,
    regeneratePONumber,
    status,
    setStatus,
    supplier,
    setSupplier,
    createdDate,
    setCreatedDate,
    expectedDate,
    setExpectedDate,
    deliverToStore,
    setDeliverToStore,
    paymentTerms,
    setPaymentTerms,
    note,
    setNote,
    shippingFee,
    setShippingFee,
    vatRate,
    setVatRate,
    computed,
    canSave,
    onSave,
    addLine,
    removeLine,
    updateLine,
    typeLineProductCodeSuffix,
    clampNumber,
  };
}
