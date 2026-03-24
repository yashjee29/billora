import { useMemo, useState } from "react";
import { mockInvoices } from "../../data/mockInvoices";
import { type Invoice } from "../../types/invoices.type";

type FilterOption = {
  label: string;
  value: string;
};

type StatusFilter = "all" | Invoice["status"];

export function useInvoices() {
  const [search, setSearch] = useState("");
  const [storeFilter, setStoreFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const storeOptions = useMemo<FilterOption[]>(() => {
    const stores = Array.from(new Set(mockInvoices.map((invoice) => invoice.store)));
    return [
      { label: "All Stores", value: "all" },
      ...stores.map((store) => ({ label: store, value: store })),
    ];
  }, []);

  const statusOptions = useMemo<FilterOption[]>(() => {
    return [
      { label: "All Status", value: "all" },
      { label: "Paid", value: "paid" },
      { label: "Pending", value: "pending" },
      { label: "Overdue", value: "overdue" },
    ];
  }, []);

  const filteredInvoices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return mockInvoices.filter((invoice) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        invoice.invoiceNo.toLowerCase().includes(normalizedSearch) ||
        invoice.customer.toLowerCase().includes(normalizedSearch);

      const matchesStore = storeFilter === "all" || invoice.store === storeFilter;
      const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
      const matchesFromDate = !dateFrom || invoice.date >= dateFrom;
      const matchesToDate = !dateTo || invoice.date <= dateTo;

      return matchesSearch && matchesStore && matchesStatus && matchesFromDate && matchesToDate;
    });
  }, [search, storeFilter, statusFilter, dateFrom, dateTo]);

  return {
    invoices: mockInvoices,
    filteredInvoices,
    storeOptions,
    statusOptions,
    search,
    setSearch,
    storeFilter,
    setStoreFilter,
    statusFilter,
    setStatusFilter,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
  };
}
