import { useCallback, useMemo } from "react";
import { products as mockProducts } from "../../data/mockProductData";

const codePrefix = "C/";

function normalizeCodeSuffix(rawValue: string) {
  return rawValue.toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

function formatProductCode(suffix: string) {
  const normalizedSuffix = normalizeCodeSuffix(suffix);
  return normalizedSuffix ? `${codePrefix}${normalizedSuffix}` : "";
}

function getCodeSuffix(fullCode: string) {
  if (!fullCode) return "";
  if (fullCode.startsWith(codePrefix)) return fullCode.slice(codePrefix.length);
  return fullCode;
}

export function useProductCodeLookup() {
  const productsByCode = useMemo(() => {
    const map = new Map<string, (typeof mockProducts)[number]>();
    for (const product of mockProducts) {
      map.set(product.code.toUpperCase(), product);
    }
    return map;
  }, []);

  const findProductByCode = useCallback(
    (code: string) => {
      if (!code) return null;
      return productsByCode.get(code.toUpperCase()) ?? null;
    },
    [productsByCode]
  );

  const findProductBySuffix = useCallback(
    (suffix: string) => {
      const code = formatProductCode(suffix);
      if (!code) return null;
      return findProductByCode(code);
    },
    [findProductByCode]
  );

  return {
    codePrefix,
    normalizeCodeSuffix,
    formatProductCode,
    getCodeSuffix,
    findProductByCode,
    findProductBySuffix,
  };
}
