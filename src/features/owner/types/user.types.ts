export type UserRole = "owner" | "shop_user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  permissions: string[];
  lastLogin: string;
}