export type UserDetails = {
  id: string;
  name: string;
  email: string;
  roles: Roles[];
  accountStatus: string;
  permissions: string[];
  selectedTenant: SelectedTenantDetails | null;
  imageUri: string;
};

export type SelectedTenantDetails = {
  id: string;
  name: string;
  abbreviation: string;
  deploymentUrl: string;
  logo: string;
};

export type TenantDetails = {
  id: string;
  name: string;
  abbreviation: string;
  orgSlugId: string;
  createdAt: number;
  updatedAt: number;
  deploymentUrl: string;
  isDeleted: boolean;
  logo: string;
  createdBy: string;
};

export type TenantFormFields = {
  name: string;
  orgSlugId: string;
  abbreviation: string;
  deploymentUrl: string;
};

export type CoreState = {
  isUserDetailsLoading: boolean;
  userDetails: UserDetails;

  isTenantsLoading: boolean;
  tenants: TenantDetails[];
  isSelectingTenant: boolean;

  isBlobSasTokenParamsLoading: boolean;
  blobAdminSasTokenParams: Record<string, string> | undefined;
  blobTenantSasTokenParams: Record<string, string> | undefined;
};

export type CoreActions = {
  populateUserDetails: (options?: { force?: boolean }) => void;
  populateTenants: (options?: { force?: boolean }) => void;
  selectTenant: (tenantId: string | null) => void;
  resetStore: () => void;
  populateBlobSasTokenParams: (options?: { force?: boolean }) => void;
};

export type CoreStore = CoreState & CoreActions;

// Role Types
export type Roles = {
  id: string;
  name: string;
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
  data: T[];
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

export type AvatarPresignedUrl = {
  uploadUrl: string;
  fileKey: string;
};
