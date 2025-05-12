import {
  CoreState,
  CoreStore,
  RoleState,
  RoleStore,
} from "@/constraints/types/core-types";
import { isEmpty } from "lodash";
import { getUserDetails, getUserTenants } from "@/services/user-service";
import { getRolesService } from "@/services/auth-services";
import { parseRoles } from "@/utils/parsing-utils";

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

  const userDetails = await getUserDetails();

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

  const tenants = await getUserTenants();

  set({ isTenantsLoading: false, tenants });
};

/**
 * Selects a tenant by index in the store
 * @param set Function to update the store state
 * @param tenantIndex The index of the tenant to select in the tenants array
 * @returns void
 */
export const selectTenantAction = (
  set: (state: Partial<CoreState>) => void,
  tenantIndex: number | null
): void => {
  set({ currentTenantIndex: tenantIndex });
};

export const populateRolesAction = async (
  set: (state: Partial<RoleState>) => void,
  get: () => RoleStore,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.roles) && !options?.force) return;

  set({ isRolesLoading: true });

  const response = await getRolesService();
  const parsedRoles = Array.isArray(response?.data)
    ? response.data.map(parseRoles)
    : [];
  set({ isRolesLoading: false, roles: parsedRoles });
};
