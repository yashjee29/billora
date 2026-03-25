import { useMemo, useState } from "react";
import type { BannerState, InvoiceStatus, InvoiceTotals, LineItem } from "../types/createInvoice.types";
import { products as mockProducts } from "../../data/mockProductData";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function defaultLineItem(): LineItem {
  return {
    id: createId(),
    description: "",
    sku: "",
    quantity: 1,
    unitPrice: 0,
    discountRate: 0,
    taxRate: 5,
  };
}

function clampNumber(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function generateInvoiceNo() {
  const year = new Date().getFullYear();
  const seq = Math.floor(Math.random() * 900) + 100;
  return `INV-${year}-${seq}`;
}

export function formatMoneyAED(value: number) {
  const safe = Number.isFinite(value) ? value : 0;
  return `AED ${safe.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function useCreateInvoiceForm() {
  const { formatProductCode, findProductByCode } = useProductCodeLookup();

  const [banner, setBanner] = useState<BannerState>(null);

  const [invoiceNo, setInvoiceNo] = useState(generateInvoiceNo());
  const [status, setStatus] = useState<InvoiceStatus>("draft");
  const [store, setStore] = useState("dubai_main");
  const [currency, setCurrency] = useState("AED");
  const [issueDate, setIssueDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [paymentTerms, setPaymentTerms] = useState("Net 14");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerTRN, setCustomerTRN] = useState("");
  const [billingAddress, setBillingAddress] = useState("");

  const [notes, setNotes] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  const [shippingFee, setShippingFee] = useState<number>(0);
  const [invoiceDiscountRate, setInvoiceDiscountRate] = useState<number>(0);

  const [items, setItems] = useState<LineItem[]>([
    defaultLineItem(),
  ]);

  const productCodeOptions = useMemo(
    () =>
      mockProducts.map((product) => ({
        label: product.code,
        value: product.code,
      })),
    []
  );

  const totals: InvoiceTotals = useMemo(() => {
    const computedLines = items.map((line) => {
      const qty = clampNumber(line.quantity, 0, 1_000_000);
      const price = clampNumber(line.unitPrice, 0, 1_000_000_000);
      const lineSubtotal = qty * price;
      const lineDiscount = (lineSubtotal * clampNumber(line.discountRate, 0, 100)) / 100;
      const taxable = Math.max(0, lineSubtotal - lineDiscount);
      const lineTax = (taxable * clampNumber(line.taxRate, 0, 100)) / 100;
      const lineTotal = taxable + lineTax;
      return {
        lineSubtotal,
        lineDiscount,
        taxable,
        lineTax,
        lineTotal,
      };
    });

    const subtotal = computedLines.reduce((acc, c) => acc + c.lineSubtotal, 0);
    const lineDiscountTotal = computedLines.reduce((acc, c) => acc + c.lineDiscount, 0);
    const taxTotal = computedLines.reduce((acc, c) => acc + c.lineTax, 0);
    const invoiceDiscount =
      (Math.max(0, subtotal - lineDiscountTotal) * clampNumber(invoiceDiscountRate, 0, 100)) / 100;
    const shipping = clampNumber(shippingFee, 0, 1_000_000_000);

    const total = Math.max(0, subtotal - lineDiscountTotal - invoiceDiscount) + taxTotal + shipping;

    return {
      subtotal,
      lineDiscountTotal,
      invoiceDiscount,
      taxTotal,
      shipping,
      total,
    };
  }, [items, invoiceDiscountRate, shippingFee]);

  const canSubmit = useMemo(() => {
    const hasCustomer = customerName.trim().length > 1;
    const hasAtLeastOneLine = items.some((l) => l.description.trim().length > 0 && l.quantity > 0);
    return hasCustomer && hasAtLeastOneLine;
  }, [customerName, items]);

  function updateLine(id: string, patch: Partial<LineItem>) {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function addLine() {
    setItems((prev) => [
      ...prev,
      defaultLineItem(),
    ]);
  }

  function typeProductCodeSuffix(id: string, rawSuffix: string) {
    const fullCode = formatProductCode(rawSuffix);
    const product = findProductByCode(fullCode);

    if (!fullCode || !product) {
      updateLine(id, {
        sku: fullCode,
        description: "",
      });
      return;
    }

    updateLine(id, {
      sku: product.code,
      description: product.name,
      unitPrice: product.salePrice,
    });
  }

  function removeLine(id: string) {
    setItems((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((l) => l.id !== id);
    });
  }

  function regenerateInvoiceNo() {
    setInvoiceNo(generateInvoiceNo());
  }

  function submit() {
    setBanner(null);

    if (!canSubmit) {
      setBanner({ type: "error", text: "Add a customer name and at least one line item to create an invoice." });
      return;
    }

    setStatus("pending");
    setBanner({ type: "success", text: "Invoice created (UI-only demo)." });
  }

  return {
    banner,
    setBanner,

    invoiceNo,
    setInvoiceNo,
    regenerateInvoiceNo,

    status,
    setStatus,
    store,
    setStore,
    currency,
    setCurrency,
    issueDate,
    setIssueDate,
    dueDate,
    setDueDate,
    paymentTerms,
    setPaymentTerms,

    customerName,
    setCustomerName,
    customerEmail,
    setCustomerEmail,
    customerPhone,
    setCustomerPhone,
    customerTRN,
    setCustomerTRN,
    billingAddress,
    setBillingAddress,

    notes,
    setNotes,
    internalNotes,
    setInternalNotes,

    shippingFee,
    setShippingFee,
    invoiceDiscountRate,
    setInvoiceDiscountRate,

    items,
    productCodeOptions,
    updateLine,
    addLine,
    removeLine,
    typeProductCodeSuffix,

    totals,
    canSubmit,
    submit,
  };
}

export function numberInput(value: string, min: number, max: number) {
  return clampNumber(Number(value), min, max);
}
