import { StatData } from "@/constraints/types/dashboard-types";

// Mock data for stats
export const globalStatsData: StatData[] = [
  {
    title: "Total Users",
    value: 1248,
    change: { value: "12%", isPositive: true },
  },
  {
    title: "Admins",
    value: 42,
    change: { value: "5%", isPositive: true },
  },
  {
    title: "Total Tenants",
    value: 24,
    change: { value: "4%", isPositive: true },
  },
  {
    title: "Active Tenants",
    value: 22,
    change: { value: "2%", isPositive: false },
  },
];

export const tenantStatsData: StatData[] = [
  {
    title: "Total Projects",
    value: 48,
    change: { value: "15%", isPositive: true },
  },
  {
    title: "Talents Count",
    value: 86,
    change: { value: "12%", isPositive: true },
  },
  {
    title: "Clients Count",
    value: 38,
    change: { value: "7%", isPositive: true },
  },
  {
    title: "Completion Rate",
    value: 86,
    change: { value: "3%", isPositive: true },
  },
];
