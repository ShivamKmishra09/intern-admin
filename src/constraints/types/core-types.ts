import { UserType } from "../enums/core-enums";

export type UserDetails = {
  id: string;
  name: string;
  type: UserType;
  imageUri: string;
};

export type TenantDetails = {
  id: string;
  name: string;
  logo: string;
  deployment_url: string;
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
};

export type CoreStore = CoreState & CoreActions;
