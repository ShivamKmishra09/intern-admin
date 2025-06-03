import { SelectedTenantDetails, TenantDetails } from "./core-types";

// Stats types
export interface StatChange {
  value: string;
  isPositive: boolean;
}

export interface StatData {
  title: string;
  value: number;
  change?: StatChange;
}

export interface StatsOverviewProps {
  stats: StatData[];
}

// Context Banner types
export interface ContextBannerProps {
  selectedTenant: SelectedTenantDetails | null;
}

// Tab types
export interface TabItem {
  value: string;
  label: string;
  component: React.FC;
}

// Activity types
export interface ActivityItemProps {
  id: number;
}

// Tenant Row types
export interface TenantRowProps {
  tenant: TenantDetails;
}

// Stats Card Component
export interface StatCardProps {
  title: string;
  value: number;
  change?: StatChange;
  className?: string;
}
