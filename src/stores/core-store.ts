import { create } from "zustand";
import {
  CoreState,
  CoreStore,
  TenantDetails,
  UserDetails,
} from "@/constraints/types/core-types";
import {
  populateUserDetailsAction,
  populateTenantsAction,
  selectTenantAction,
  populateBlobSasTokenParams,
} from "@/actions/core-actions";

const defaultInitialState: CoreState = {
  userDetails: {} as UserDetails,
  tenants: [] as TenantDetails[],
  isUserDetailsLoading: true,
  isTenantsLoading: true,
  isSelectingTenant: false,
  blobAdminSasTokenParams: undefined,
  blobTenantSasTokenParams: undefined,
  isBlobSasTokenParamsLoading: true,
};

export const useCoreStore = create<CoreStore>((set, get) => ({
  ...defaultInitialState,
  populateUserDetails: (options?: { force?: boolean }) => {
    populateUserDetailsAction(set, get, options);
  },
  populateTenants: (options?: { force?: boolean }) => {
    populateTenantsAction(set, get, options);
  },
  selectTenant: (tenantId: string | null) => {
    selectTenantAction(set, get, tenantId);
  },
  resetStore: () => set({ ...defaultInitialState }),
  populateBlobSasTokenParams: (options?: { force?: boolean }) =>
    populateBlobSasTokenParams(set, get, options),
}));
