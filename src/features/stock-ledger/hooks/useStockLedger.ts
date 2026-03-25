import { useEffect, useState } from "react";
import { type MovementType } from "../../types/ledger.type";
import { listStockLedger } from "../api/stockLedgerApi";
import type { LedgerEntry } from "../../types/ledger.type";

type MovementFilter = MovementType | "all";

export function useStockLedger() {
  const [search, setSearch] = useState("");
  const [movementType, setMovementType] = useState<MovementFilter>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [totalEntries, setTotalEntries] = useState(0);

  useEffect(() => {
    let mounted = true;

    listStockLedger({
      q: search.trim() || undefined,
      movementType: movementType === "all" ? undefined : movementType,
      from: dateFrom || undefined,
      to: dateTo || undefined,
      page: 0,
      size: 100,
    })
      .then((result) => {
        if (!mounted) return;
        setEntries(result.entries);
        setTotalEntries(result.totalElements);
      })
      .catch((error) => {
        console.error("Error fetching stock ledger:", error);
        if (!mounted) return;
        setEntries([]);
        setTotalEntries(0);
      });

    return () => {
      mounted = false;
    };
  }, [search, movementType, dateFrom, dateTo]);

  return {
    entries,
    filteredEntries: entries,
    totalEntries,
    search,
    setSearch,
    movementType,
    setMovementType,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
  };
}
