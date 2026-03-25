export interface Invoice {
  id: string;
  invoiceNo: string;
  customer: string;
  total: number;
  date: string;
  store: string;
  profit: number;
  status: "paid" | "pending" | "overdue";
}