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

  const userDetails = await getUserDetailsService();

  set({ isUserDetailsLoading: false, userDetails });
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

  const tenants = await getUserTenantsService();

  set({ isTenantsLoading: false, tenants });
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
    showToastMessage(ToastType.ERROR, "Failed to select tenant");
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

  const roles = await getRolesService();
  set({ isRolesLoading: false, roles: roles });
};

export const populateBlobSasTokenParams = async (
  set: any,
  get: any,
  options?: { force?: boolean }
) => {
  const blobSasTokenParams = get().blobSasTokenParams;
  if (!isEmpty(blobSasTokenParams) && !options?.force) return;

  const data = await getBlobSasTokenParamsService();
  set({ blobSasTokenParams: data });
};
