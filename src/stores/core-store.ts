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
} from "@/actions/core-actions";

const defaultInitialState: CoreState = {
  userDetails: {} as UserDetails,
  tenants: [] as TenantDetails[],
  currentTenantIndex: null,
  isUserDetailsLoading: true,
  isTenantsLoading: true,
};

export const useCoreStore = create<CoreStore>((set, get) => ({
  ...defaultInitialState,
  populateUserDetails: (options?: { force?: boolean }) => {
    populateUserDetailsAction(set, get, options);
  },
  populateTenants: (options?: { force?: boolean }) => {
    populateTenantsAction(set, get, options);
  },
  selectTenant: (tenantIndex: number | null) => {
    selectTenantAction(set, tenantIndex);
  },
  resetStore: () => set({ ...defaultInitialState }),
}));
