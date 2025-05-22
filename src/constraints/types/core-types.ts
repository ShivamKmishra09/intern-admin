import { UserType } from "../enums/core-enums";

export type UserDetails = {
  id: string;
  name: string;
  email: string;
  roles: Roles[];
  accountStatus: string;
  userType: string;
  permissions: string[];
};

export type TenantDetails = {
  orgSlugId: string;
  companyName: string;
  createdAt: number;
  updatedAt: number;
  deploymentUrl: string;
};

export type CoreState = {
  isUserDetailsLoading: boolean;
  userDetails: UserDetails;

  isTenantsLoading: boolean;
  tenants: TenantDetails[];
  currentTenantIndex: number | null;
};

export type CoreActions = {
  populateUserDetails: (options?: { force?: boolean }) => void;
  populateTenants: (options?: { force?: boolean }) => void;
  selectTenant: (tenantIndex: number | null) => void;
  resetStore: () => void;
};

export type CoreStore = CoreState & CoreActions;

// Role Types
export type Roles = {
  id: string;
  name: string;
  userType: UserType;
  displayName: string;
};

export type RoleState = {
  isRolesLoading: boolean;
  roles: Roles[];
};

export type RoleActions = {
  populateRoles: (options?: { force?: boolean }) => void;
  resetStore: () => void;
};

export type RoleStore = RoleState & RoleActions;

// Paginated Data Types

export type ParsedPaginatedData<T = any> = {
  metadata: {
    currentPage: number;
    pageSize: number;
    totalRecords: number;
    hasNextPage: boolean;
  };
  data: (T & { id: string; name: string })[];
};

export type PaginatedData<T = any> = {
  metadata: {
    current_page: number;
    page_size: number;
    total_records: number;
    has_next_page: boolean;
  };
  data: (T & { _id: string; name: string })[];
};

export type TenantUser = {
  id: string;
  email: string;
  accountStatus: string;
  appRoles: string[];
  checkpoint: string;
  countryCode: string;
  countryId: string;
  createdAt: number;
  emailVerified: boolean;
  isDeleted: boolean;
  isFlextern: boolean;
  listOfDepartmentId: string[];
  oauthType: string;
  phone: string;
  phoneVerified: boolean;
  retryCount: number;
  updatedAt: number;
  userType: string;
};
