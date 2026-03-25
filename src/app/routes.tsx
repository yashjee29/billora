import type { ReactElement } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { LoginPage, StoreSelectPage, useAuth } from "@/features";
import {
  AddEntryPage,
  AddProductPage,
  AddStorePage,
  AddUserPage,
  CreateInvoicePage,
  CreatePurchaseOrderPage,
  InvoicesPage,
  OwnerDashboard,
  ProductsPage,
  PurchaseOrdersPage,
  ReportsPage,
  SettingsPage,
  StockLedgerPage,
  StockSummaryPage,
  StoresPage,
  UsersPage,
} from "@/features";
import { OwnerLayout } from "@/layouts";
import { ProtectedRoute } from "@/services";
import { APP_PERMISSIONS, APP_ROLES, type AppPermission } from "@/shared/access";

type OwnerRouteConfig = {
  path: string;
  element: ReactElement;
  requiredPermissions?: AppPermission | AppPermission[];
};

const ownerRoutes: OwnerRouteConfig[] = [
  {
    path: "dashboard",
    element: <OwnerDashboard />,
    requiredPermissions: APP_PERMISSIONS.VIEW_REPORTS,
  },
  {
    path: "products",
    element: <ProductsPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "products/add",
    element: <AddProductPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "products/edit/:id",
    element: <AddProductPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PRODUCTS,
  },
  {
    path: "stock-ledger",
    element: <StockLedgerPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STOCK,
  },
  {
    path: "stock-ledger/add",
    element: <AddEntryPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STOCK,
  },
  {
    path: "stock-summary",
    element: <StockSummaryPage />,
    requiredPermissions: APP_PERMISSIONS.VIEW_STOCK,
  },
  {
    path: "purchase-orders",
    element: <PurchaseOrdersPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  },
  {
    path: "purchase-orders/create",
    element: <CreatePurchaseOrderPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_PURCHASE_ORDERS,
  },
  {
    path: "invoices",
    element: <InvoicesPage />,
    requiredPermissions: APP_PERMISSIONS.CREATE_INVOICE,
  },
  {
    path: "invoices/create",
    element: <CreateInvoicePage />,
    requiredPermissions: APP_PERMISSIONS.CREATE_INVOICE,
  },
  {
    path: "reports",
    element: <ReportsPage />,
    requiredPermissions: [APP_PERMISSIONS.VIEW_REPORTS, APP_PERMISSIONS.VIEW_PROFIT],
  },
  {
    path: "users",
    element: <UsersPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_USERS,
  },
  {
    path: "users/add",
    element: <AddUserPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_USERS,
  },
  {
    path: "stores",
    element: <StoresPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
  {
    path: "settings",
    element: <SettingsPage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_SETTINGS,
  },
  {
    path: "settings/add-store",
    element: <AddStorePage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
  {
    path: "settings/edit-store/:storeId",
    element: <AddStorePage />,
    requiredPermissions: APP_PERMISSIONS.MANAGE_STORES,
  },
];

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate
                to={
                  user.role?.toLowerCase() === APP_ROLES.OWNER
                    ? "/owner/dashboard"
                    : "/select-store"
                }
                replace
              />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route path="/select-store" element={<StoreSelectPage />} />
        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRole={APP_ROLES.OWNER}>
              <OwnerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          {ownerRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute
                  allowedRole={APP_ROLES.OWNER}
                  requiredPermissions={route.requiredPermissions}
                >
                  {route.element}
                </ProtectedRoute>
              }
            />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
