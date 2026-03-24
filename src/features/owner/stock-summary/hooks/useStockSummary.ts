import { useMemo, useState } from "react";
import { mockStockData } from "../../data/mockStockData";

export function useStockSummary() {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return mockStockData;
    }

    return mockStockData.filter((item) => {
      return (
        item.productCode.toLowerCase().includes(normalizedSearch) ||
        item.productName.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [search]);

  return {
    items: mockStockData,
    filteredItems,
    search,
    setSearch,
  };
}
