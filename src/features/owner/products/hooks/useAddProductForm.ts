import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import { products } from "../../data/mockProductData";
import api from "../../../../api/axios";
import { type Product } from "../../types/product.type";

type Banner = null | { type: "success" | "error"; text: string };
export type Status = "active" | "inactive";

type SelectOption = {
  label: string;
  value: string;
};

type ProductsApiItem = {
  id: string;
  productCode: string;
  name: string;
  category: string;
  salePrice: number;
  costPrice: number;
  openingStock: number;
  reorderLevel: number;
  unit: string;
  status: "ACTIVE" | "INACTIVE";
};

type ProductsApiPage = {
  content: ProductsApiItem[];
};

function toProduct(item: ProductsApiItem): Product {
  return {
    id: item.id,
    code: item.productCode,
    name: item.name,
    category: item.category,
    salePrice: item.salePrice,
    costPrice: item.costPrice,
    openingStock: item.openingStock,
    reorderLevel: item.reorderLevel,
    unit: item.unit,
    status: item.status,
  };
}

function numberOr(value: string, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function generateProductCode() {
  return String(Math.floor(1 + Math.random() * 999999)).padStart(6, "0");
}

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const maybeMessage = (data as { message?: unknown; error?: unknown }).message
        ?? (data as { message?: unknown; error?: unknown }).error;

      if (typeof maybeMessage === "string" && maybeMessage.trim()) {
        return maybeMessage;
      }
    }

    if (error.response?.status) {
      return `Create product failed with status ${error.response.status}.`;
    }

    return "Unable to connect to product service. Please try again.";
  }

  return "Unable to create product. Please try again.";
}

type UseAddProductFormOptions = {
  productId?: string;
  initialProduct?: Product;
};

function toStatus(value: Product["status"]): Status {
  return value === "INACTIVE" ? "inactive" : "active";
}

function toApiStatus(value: Status): Product["status"] {
  return value === "inactive" ? "INACTIVE" : "ACTIVE";
}

export function useAddProductForm({ productId, initialProduct }: UseAddProductFormOptions = {}) {
  const isEditMode = Boolean(productId);

  const categoryOptions = useMemo(() => {
    const categories = Array.from(new Set(products.map((product) => product.category))).sort();
    return categories.length ? categories : ["Uncategorized"];
  }, []);

  const categorySelectOptions = useMemo<SelectOption[]>(
    () => categoryOptions.map((categoryOption) => ({ label: categoryOption, value: categoryOption })),
    [categoryOptions]
  );

  const statusSelectOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
    []
  );

  const unitSelectOptions = useMemo<SelectOption[]>(
    () => [
      { label: "pcs", value: "pcs" },
      { label: "box", value: "box" },
      { label: "meter", value: "meter" },
      { label: "set", value: "set" },
    ],
    []
  );

  const storeSelectOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Dubai Main", value: "dubai_main" },
      { label: "Abu Dhabi", value: "abu_dhabi" },
      { label: "Sharjah", value: "sharjah" },
    ],
    []
  );

  const [banner, setBanner] = useState<Banner>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [codeSuffix, setCodeSuffix] = useState(generateProductCode());
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categoryOptions[0] ?? "Uncategorized");
  const [status, setStatus] = useState<Status>("active");

  const [salePriceRaw, setSalePriceRaw] = useState("0");
  const [costPriceRaw, setCostPriceRaw] = useState("0");
  const [openingStockRaw, setOpeningStockRaw] = useState("0");
  const [reorderLevelRaw, setReorderLevelRaw] = useState("0");
  const [store, setStore] = useState("dubai_main");
  const [unit, setUnit] = useState("pcs");

  const code = `C/${codeSuffix}`;

  function handleCodeSuffixChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, "");
    setCodeSuffix(digitsOnly);
  }

  function regenerateCode() {
    setCodeSuffix(generateProductCode());
  }

  const salePrice = numberOr(salePriceRaw, 0);
  const costPrice = numberOr(costPriceRaw, 0);
  const openingStock = Math.max(0, Math.floor(numberOr(openingStockRaw, 0)));
  const reorderLevel = Math.max(0, Math.floor(numberOr(reorderLevelRaw, 0)));

  const grossProfit = salePrice - costPrice;
  const marginPct = salePrice > 0 ? (grossProfit / salePrice) * 100 : 0;
  const markupPct = costPrice > 0 ? (grossProfit / costPrice) * 100 : 0;

  const inventoryValue = openingStock * costPrice;

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    if (initialProduct) {
      setCodeSuffix(initialProduct.code.replace(/^C\//i, ""));
      setName(initialProduct.name);
      setCategory(initialProduct.category);
      setStatus(toStatus(initialProduct.status));
      setSalePriceRaw(String(initialProduct.salePrice));
      setCostPriceRaw(String(initialProduct.costPrice));
      setOpeningStockRaw(String(initialProduct.openingStock));
      setReorderLevelRaw(String(initialProduct.reorderLevel));
      setUnit(initialProduct.unit || "pcs");
      return;
    }

    let mounted = true;
    setIsLoading(true);

    api.get<ProductsApiPage>("/products", {
      params: { page: 0, size: 200 },
    })
      .then((response) => {
        if (!mounted) return;

        const items = Array.isArray(response.data?.content) ? response.data.content.map(toProduct) : [];
        const existing = items.find((item) => item.id === productId);

        if (!existing) {
          setBanner({ type: "error", text: "Product not found." });
          return;
        }

        setCodeSuffix(existing.code.replace(/^C\//i, ""));
        setName(existing.name);
        setCategory(existing.category);
        setStatus(toStatus(existing.status));
        setSalePriceRaw(String(existing.salePrice));
        setCostPriceRaw(String(existing.costPrice));
        setOpeningStockRaw(String(existing.openingStock));
        setReorderLevelRaw(String(existing.reorderLevel));
        setUnit(existing.unit || "pcs");
      })
      .catch((error) => {
        if (!mounted) return;
        setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      })
      .finally(() => {
        if (!mounted) return;
        setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [isEditMode, initialProduct, productId]);

  const canSave = useMemo(() => {
    if (isSaving || isLoading) return false;
    if (!name.trim()) return false;
    if (!isEditMode && !codeSuffix.trim()) return false;
    if (salePrice < 0 || costPrice < 0) return false;
    return true;
  }, [isSaving, isLoading, name, codeSuffix, salePrice, costPrice, isEditMode]);

  async function onSave() {
    setBanner(null);

    if (!canSave) {
      setBanner({ type: "error", text: "Fill in product name and code digits before saving." });
      return;
    }

    setIsSaving(true);

    try {
      if (isEditMode && productId) {
        await api.put(`/products/${productId}`, {
          name: name.trim(),
          category,
          salePrice,
          costPrice,
          reorderLevel,
          unit,
          status: toApiStatus(status),
        });

        setBanner({ type: "success", text: "Product updated successfully." });
      } else {
        await api.post("/products", {
          productCode: code,
          name: name.trim(),
          category,
          salePrice,
          costPrice,
          openingStock,
          reorderLevel,
          unit,
        });

        setBanner({ type: "success", text: "Product created successfully." });
      }
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    banner,
    isSaving,
    isLoading,
    isEditMode,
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
  };
}
