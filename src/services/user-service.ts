import { mockTenants, mockUserDetails } from "@/mocks/core-mocks";
import { handleError } from "@/utils/error-utils";
import { simulateNetworkRequest } from "@/utils/miscellaneous-utils";
import { parseUserDetails } from "@/utils/parsing-utils";

/**
 * Fetches user details including app roles.
 * @returns A Promise that resolves to the user details.
 * @throws {Error} If the user details retrieval fails or an unexpected error occurs.
 */
export const getUserDetails = async () => {
  //   const config = {
  //     withCredentials: true,
  //   };
  try {
    const response = await simulateNetworkRequest(mockUserDetails);

    return parseUserDetails(response.data);
  } catch (error) {
    // TODO: Implement logout
    handleError(
      error as Error,
      "An unexpected error occurred while fetching user details"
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
