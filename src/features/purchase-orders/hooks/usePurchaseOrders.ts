import { useMemo, useState } from "react";
import { mockPO } from "../../data/mockPO";
import { type PurchaseOrder } from "../../types/po.type";

type StatusFilter = "All" | "Pending" | "Received";

function toStatusFilter(status: PurchaseOrder["status"]): StatusFilter {
  return status === "pending" ? "Pending" : "Received";
}

export function usePurchaseOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return mockPO.filter((order) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        order.poNumber.toLowerCase().includes(normalizedSearch) ||
        order.supplier.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All" || toStatusFilter(order.status) === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const selectedOrder = useMemo(() => {
    if (!selectedOrderId) {
      return null;
    }

    return mockPO.find((order) => order.id === selectedOrderId) ?? null;
  }, [selectedOrderId]);

  function viewOrder(orderId: string) {
    setSelectedOrderId(orderId);
  }

  function clearViewedOrder() {
    setSelectedOrderId(null);
  }

  return {
    orders: mockPO,
    filteredOrders,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    selectedOrder,
    viewOrder,
    clearViewedOrder,
  };
}
