import { create } from "zustand";
import {
  CoreState,
  CoreStore,
  FeedbackSkeleton,
  TenantDetails,
  UserDetails,
} from "@/constraints/types/core-types";
import {
  populateUserDetailsAction,
  populateTenantsAction,
  selectTenantAction,
  populateBlobSasTokenParams,
  populateFeedbackSkeletonsAction,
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

  isFeedbackSkeletonsLoading: false,
  feedbackSkeletons: [] as FeedbackSkeleton[],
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
  populateFeedbackSkeletons: (options?: { force?: boolean }) => {
    populateFeedbackSkeletonsAction(set, get, options);
  },
}));
