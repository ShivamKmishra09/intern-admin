import { mockTenants } from "@/mocks/core-mocks";
import { handleError } from "@/utils/error-utils";
import { simulateNetworkRequest } from "@/utils/miscellaneous-utils";
import { parseUserDetails } from "@/utils/parsing-utils";
import axios from "axios";
import { routes } from "@/utils/api";

/**
 * Fetches the details of the currently authenticated user.
 * @returns The parsed user details or undefined if an error occurs.
 */
export const getUserDetailsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.user.me, config);
    return parseUserDetails(response.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching roles"
    );
  }
};

/**
 * Fetches the list of tenants associated with the current user.
 * @returns A Promise that resolves to an array of user tenants.
 * @throws {Error} If the tenant retrieval fails or an unexpected error occurs.
 */
export const getUserTenants = async () => {
  try {
    // Simulate fetching tenants from an API
    const response = await simulateNetworkRequest(mockTenants);

    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching user tenants"
    );
    return [];
  }
};
