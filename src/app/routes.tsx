import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom"
import ProtectedRoute from "../services/ProtectedRoute"
import LoginPage from "../features/auth/pages/LoginPage"
import StoreSelectPage from "../features/auth/pages/StoreSelectPage"
import { useAuth } from "../features/auth/context/AuthContext"
import OwnerLayout from "../layouts/OwnerLayout"
import OwnerDashboard from "../features/owner/dashboard/pages/OwnerDashboard"
import ProductsPage from "../features/owner/products/pages/ProductsPage"
import AddProductPage from "../features/owner/products/pages/AddProductPage"
import StockLedgerPage from "../features/owner/stock-ledger/pages/StockLedgerPage"
import AddEntryPage from "../features/owner/stock-ledger/pages/AddEntryPage"
import StockSummaryPage from "../features/owner/stock-summary/pages/StockSummaryPage"
import PurchaseOrdersPage from "../features/owner/purchase-orders/pages/PurchaseOrdersPage"
import CreatePurchaseOrderPage from "../features/owner/purchase-orders/pages/CreatePurchaseOrderPage"
import InvoicesPage from "../features/owner/invoices/pages/InvoicesPage"
import CreateInvoicePage from "../features/owner/create-invoice/pages/CreateInvoicePage"
import ReportsPage from "../features/owner/reports/pages/ReportsPage"
import UsersPage from "../features/owner/users/pages/UsersPage"
import AddUserPage from "../features/owner/users/pages/AddUserPage"
import SettingsPage from "../features/owner/settings/pages/SettingsPage"
import AddStorePage from "../features/owner/settings/pages/AddStorePage"
import StoresPage from "../features/owner/stores/pages/StoresPage"

export default function AppRoutes() {
    const { user } = useAuth();

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        user ? (
                            <Navigate to={user.role?.toLowerCase() === "owner" ? "/owner/dashboard" : "/select-store"} replace />
                        ) : (
                            <LoginPage />
                        )
                    }
                />
                <Route path="/select-store" element={<StoreSelectPage />} />
                {/* Owner routes */}
                <Route path="/owner" element={<ProtectedRoute allowedRole="OWNER"><OwnerLayout /></ProtectedRoute>}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<OwnerDashboard />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="products/add" element={<AddProductPage />} />
                    <Route path="products/edit/:id" element={<AddProductPage />} />
                    <Route path="stock-ledger" element={<StockLedgerPage />} />
                    <Route path="stock-ledger/add" element={<AddEntryPage />} />
                    <Route path="stock-summary" element={<StockSummaryPage />} />
                    <Route path="purchase-orders" element={<PurchaseOrdersPage />} />
                    <Route path="purchase-orders/create" element={<CreatePurchaseOrderPage />} />
                    <Route path="invoices" element={<InvoicesPage />} />
                    <Route path="invoices/create" element={<CreateInvoicePage />} />
                    <Route path="reports" element={<ReportsPage />} />
                    <Route path="users" element={<UsersPage />} />
                    <Route path="users/add" element={<AddUserPage />} />
                    <Route path="stores" element={<StoresPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="settings/add-store" element={<AddStorePage />} />
                    <Route path="settings/edit-store/:storeId" element={<AddStorePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}