import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import api from "../../../../api/axios";
import { type User, type UserRole } from "../../types/user.types";

const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

const PERMISSION_INDEX: string[] = [
  "Create Invoice",
  "Edit Products",
  "View Profit",
  "Manage Stock",
  "View Stock",
];

type ApiUser = {
  id: string;
  name?: string | null;
  email: string;
  role?: string | null;
  status?: string | null;
  active?: boolean | null;
  perms?: number | null;
  lastLoginAt?: string | null;
};

function normalizeRole(roleRaw?: string | null): UserRole {
  return roleRaw?.toUpperCase() === "OWNER" ? "owner" : "shop_user";
}

function normalizeActive(status?: string | null, active?: boolean | null): boolean {
  if (typeof active === "boolean") return active;
  return status?.toLowerCase() === "active";
}

function formatLastLogin(lastLoginAt?: string | null): string {
  if (!lastLoginAt) return "Never";
  const date = new Date(lastLoginAt);
  if (Number.isNaN(date.getTime())) return "Never";
  return date.toLocaleString();
}

function decodePermissions(role: UserRole, perms?: number | null): string[] {
  if (role === "owner") return ["Full Access"];
  if (typeof perms !== "number" || perms <= 0) return [];

  const decoded: string[] = [];
  for (let idx = 0; idx < PERMISSION_INDEX.length; idx += 1) {
    if ((perms & (1 << idx)) !== 0) {
      decoded.push(PERMISSION_INDEX[idx]);
    }
  }

  return decoded;
}

function mapApiUser(row: ApiUser): User {
  const role = normalizeRole(row.role);
  return {
    id: row.id,
    name: row.name?.trim() || row.email,
    email: row.email,
    role,
    isActive: normalizeActive(row.status, row.active),
    permissions: decodePermissions(role, row.perms),
    lastLogin: formatLastLogin(row.lastLoginAt),
  };
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchUsers() {
      setIsLoading(true);
      setError(null);

      const accessToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
      if (!accessToken) {
        if (!active) return;
        setError("Authentication token missing. Please login again.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.get<ApiUser[]>("/users", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!active) return;
        const rows = Array.isArray(response.data) ? response.data : [];
        setUsers(rows.map(mapApiUser));
      } catch (err) {
        if (!active) return;

        let message = "Failed to load users.";
        if (err instanceof AxiosError) {
          const payload = err.response?.data as { message?: unknown } | undefined;
          if (typeof payload?.message === "string" && payload.message.trim()) {
            message = payload.message;
          } else if (err.response?.status === 401) {
            message = "Session expired. Please login again.";
          } else if (err.response?.status === 403) {
            message = "Only owners can access users list.";
          }
        }

        setError(message);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    fetchUsers();
    return () => {
      active = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  return {
    users,
    filteredUsers,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    isLoading,
    error,
  };
}