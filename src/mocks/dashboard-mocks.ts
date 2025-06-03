import { StatData } from "@/constraints/types/dashboard-types";

// Mock data for stats
export const globalStatsData: StatData[] = [
  {
    title: "Total Admins",
    value: 6,
    change: { value: "12%", isPositive: true },
  },
  {
    title: "Active Admins",
    value: 4,
    change: { value: "5%", isPositive: true },
  },
  {
    title: "Total Tenants",
    value: 4,
    change: { value: "4%", isPositive: true },
  },
];

export const tenantStatsData: StatData[] = [
  {
    title: "Total Projects",
    value: 48,
    change: { value: "15%", isPositive: true },
  },
  {
    title: "Talents",
    value: 86,
    change: { value: "12%", isPositive: true },
  },
  {
    title: "Clients",
    value: 38,
    change: { value: "7%", isPositive: true },
  },
  {
    title: "Pull Requests",
    value: 86,
    change: { value: "3%", isPositive: true },
  },
];
