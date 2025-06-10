import {
  CoreState,
  CoreStore,
  RoleState,
  RoleStore,
} from "@/constraints/types/core-types";
import { isEmpty } from "lodash";
import {
  getBlobSasTokenParamsService,
  getUserDetailsService,
  getUserTenantsService,
  selectUserTenantsService,
} from "@/services/user-service";
import { getRolesService } from "@/services/auth-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { getFeedbackSkeletonsService } from "@/services/project-service";

/**
 * Fetches user details from the mock data
 * @param set Function to update the store state
 * @param get Function to retrieve the current store state
 * @param options Optional parameters for fetching user details
 * @param options.force Force fetch even if data already exists
 * @returns Promise that resolves when the operation is complete
 */
export const populateUserDetailsAction = async (
  set: (state: Partial<CoreState>) => void,
  get: () => CoreStore,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.userDetails) && !options?.force) return;

  set({ isUserDetailsLoading: true });

  try {
    const userDetails = await getUserDetailsService();
    set({ isUserDetailsLoading: false, userDetails });
  } catch (error) {
    set({ isUserDetailsLoading: false });
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error ? error.message : "Failed to fetch user details"
    );
  }
};

/**
 * Fetches tenant list from the mock data
 * @param set Function to update the store state
 * @param get Function to retrieve the current store state
 * @param options Optional parameters for fetching tenants
 * @param options.force Force fetch even if data already exists
 * @returns Promise that resolves when the operation is complete
 */
export const populateTenantsAction = async (
  set: (state: Partial<CoreState>) => void,
  get: () => CoreStore,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.tenants) && !options?.force) return;

  set({ isTenantsLoading: true });

  try {
    const tenants = await getUserTenantsService();
    set({ isTenantsLoading: false, tenants });
  } catch (error) {
    set({ isTenantsLoading: false });
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error ? error.message : "Failed to fetch tenants"
    );
  }
};

/**
 * Selects a tenant by index in the store
 * @param set Function to update the store state
 * @param tenantIndex The index of the tenant to select in the tenants array
 * @returns void
 */
export const selectTenantAction = async (
  set: (state: Partial<CoreState>) => void,
  get: () => CoreStore,
  tenantId: string | null
): Promise<void> => {
  const store = get();
  set({ isSelectingTenant: true });
  try {
    await selectUserTenantsService(tenantId);
    await store.populateUserDetails({ force: true });
  } catch (error) {
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error ? error.message : "Failed to select tenant"
    );
  } finally {
    set({ isSelectingTenant: false });
  }
};

export const populateRolesAction = async (
  set: (state: Partial<RoleState>) => void,
  get: () => RoleStore,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.roles) && !options?.force) return;

  set({ isRolesLoading: true });

  try {
    const roles = await getRolesService();
    set({ isRolesLoading: false, roles: roles });
  } catch (error) {
    set({ isRolesLoading: false });
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error ? error.message : "Failed to fetch roles"
    );
  }
};

export const populateBlobSasTokenParams = async (
  set: any,
  get: any,
  options?: { force?: boolean }
) => {
  const blobSasTokenParams = get().blobSasTokenParams;
  if (!isEmpty(blobSasTokenParams) && !options?.force) return;

  set({ isBlobSasTokenParamsLoading: true });

  try {
    const data = await getBlobSasTokenParamsService();
    set({
      blobAdminSasTokenParams: data?.adminSasParams,
      blobTenantSasTokenParams: data?.tenantSasParams,
    });
  } catch (error) {
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error
        ? error.message
        : "Failed to fetch blob SAS token params"
    );
  } finally {
    set({ isBlobSasTokenParamsLoading: false });
  }
};

export const populateFeedbackSkeletonsAction = async (
  set: (state: Partial<CoreState>) => void,
  get: () => CoreStore,
  options?: { force?: boolean }
): Promise<void> => {
  const currentFeedbackSkeletons = get().feedbackSkeletons;
  if (!isEmpty(currentFeedbackSkeletons) && !options?.force) return;

  set({ isFeedbackSkeletonsLoading: true });
  try {
    const feedbackSkeletons = await getFeedbackSkeletonsService();
    set({ isFeedbackSkeletonsLoading: false, feedbackSkeletons });
  } catch (error: unknown) {
    set({ isFeedbackSkeletonsLoading: false });
    showToastMessage(
      ToastType.ERROR,
      error instanceof Error
        ? error.message
        : "Failed to fetch feedback skeletons"
    );
  }
};
