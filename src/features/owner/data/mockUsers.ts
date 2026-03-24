import { type User } from "../types/user.types";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Ahmed Khan",
    email: "ahmed@stockpro.ae",
    role: "owner",
    isActive: true,
    permissions: ["Full Access"],
    lastLogin: "2024-12-05 09:30",
  },
  {
    id: "2",
    name: "Sarah Al Maktoum",
    email: "sarah@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: ["Edit Products", "View Profit", "Manage Stock"],
    lastLogin: "2024-12-05 08:45",
  },
  {
    id: "3",
    name: "Mohammed Rashid",
    email: "mohammed@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: ["Create Invoice", "View Stock"],
    lastLogin: "2024-12-04 17:20",
  },
  {
    id: "4",
    name: "Fatima Al Hassan",
    email: "fatima@stockpro.ae",
    role: "shop_user",
    isActive: true,
    permissions: ["Create Invoice"],
    lastLogin: "2024-12-04 16:00",
  },
  {
    id: "5",
    name: "Omar Abdullah",
    email: "omar@stockpro.ae",
    role: "shop_user",
    isActive: false,
    permissions: ["View Profit"],
    lastLogin: "2024-11-30 10:15",
  },
];