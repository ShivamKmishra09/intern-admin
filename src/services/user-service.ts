import { handleError } from "@/utils/error-utils";
import {
  parseUserDetails,
  parseTenants,
  parseTenant,
  parseUsers,
  parseTenantUsers,
} from "@/utils/parsing-utils";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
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
    return parseUserDetails(response.data.data);
  } catch (error) {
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
export const getUserTenantsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.tenant.getTenants,
      config
    );
    return parseTenants(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching user tenants"
    );
    return [];
  }
};

/**
 * Selects a tenant for the current user.
 * @param {string | null} tenant_id - The ID of the tenant to select (or null for global admin).
 * @returns The API response with status and message.
 */
export const selectUserTenantsService = async (tenantId: string | null) => {
  const config = { withCredentials: true, params: { tenant_id: tenantId } };
  try {
    const response = await axios.put(
      routes.flexAdmin.tenant.selectTenant,
      {},
      config
    );
    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching user tenants"
    );
    return [];
  }
};

/**
 * Creates a new tenant.
 * @param {string} name - The name of the tenant.
 * @param {string} abbreviation - The abbreviation for the tenant.
 * @param {string} org_slug_id - The organization slug ID.
 * @param {string} deployment_url - The deployment URL for the tenant.
 * @returns  Created tenant's data.
 */
export const createTenantService = async (
  name: string,
  abbreviation: string,
  orgSlugId: string,
  deploymentUrl: string
) => {
  const config = { withCredentials: true };
  const payload = {
    name: name,
    abbreviation: abbreviation,
    org_slug_id: orgSlugId,
    deployment_url: deploymentUrl,
  };
  try {
    const response = await axios.post(
      routes.flexAdmin.tenant.createTenant,
      payload,
      config
    );
    if (response.status !== 200) {
      console.error(response.data);
    }
    return parseTenant(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching user tenants"
    );
    return [];
  }
};

/**
 * Updates a user's profile information.
 * @param userId - The ID of the user to update
 * @param updateData - The data to update (name, app_roles, user_type, account_status)
 * @returns The Axios response or undefined if an error occurs
 */
export const updateUserService = async (
  userId: string,
  updateData: {
    name?: string;
    app_roles?: string[];
    user_type?: string;
    account_status?: string;
  }
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.put(
      routes.flexAdmin.user.update(userId),
      updateData,
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while updating user"
    );
  }
};

/**
 * Searches for users based on a search term.
 * @param searchTerm - The term to search for (name or email)
 * @returns The Axios response or undefined if an error occurs
 */
export const searchUsersService = async (searchTerm: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.user.search(searchTerm),
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while searching users"
    );
  }
};

/**
 * Fetches all users from the backend.
 * @param page - The page number (default: 1)
 * @param pageSize - Number of items per page (default: 10)
 * @param search - Optional search term
 * @param roles - Optional array of roles
 * @param accountStatus - Optional account status
 * @param sortBy - Optional sort by field
 * @returns The Axios response or undefined if an error occurs
 */
export const getAllUsersService = async (
  page: number = 1,
  pageSize: number = 10,
  search?: string,
  roles?: string[],
  accountStatus?: string,
  sortBy?: string
): Promise<ParsedPaginatedData> => {
  const config = { withCredentials: true };
  try {
    const params = new URLSearchParams();
    params.append("page", page.toString());
    params.append("page_size", pageSize.toString());

    if (search) {
      params.append("search", search);
    }

    if (roles && roles.length > 0) {
      roles.forEach((role) => params.append("roles", role));
    }

    if (accountStatus) {
      params.append("account_status", accountStatus);
    }

    if (sortBy) {
      params.append("sort_by", sortBy);
    }

    const response = await axios.get(
      `${routes.flexAdmin.user.search("", 1, 10).split("?")[0]}?${params.toString()}`,
      config
    );

    if (response && response.data && response.data.data) {
      const { metadata, data } = response.data.data;
      return {
        metadata: {
          currentPage: metadata.current_page - 1,
          pageSize: metadata.page_size,
          totalRecords: metadata.total_records,
          hasNextPage: metadata.has_next_page,
        },
        data: parseUsers(data),
      };
    }

    throw new Error("Invalid response format");
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching users"
    );
    throw error;
  }
};

/**
 * Deletes a user by their ID.
 * @param userId - The ID of the user to delete
 * @returns The Axios response or undefined if an error occurs
 */
export const deleteUserService = async (userId: string) => {
  const config = { withCredentials: true };
  const deleteData = { is_deleted: true };
  try {
    const response = await axios.delete(routes.flexAdmin.user.delete(userId), {
      ...config,
      data: deleteData,
    });
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while deleting user"
    );
  }
};

/**
 * Fetches tenant users from the backend.
 * @param page - The page number (default: 1)
 * @param pageSize - Number of items per page (default: 10)
 * @param search - Optional search term (searches by email for tenant users, name for admin users)
 * @param roles - Optional array of roles
 * @param accountStatus - Optional account status filter
 * @param sortBy - Optional sort by field (name or last_active)
 * @returns The Axios response or undefined if an error occurs
 */
export const getTenantUsersService = async (
  page: number = 1,
  pageSize: number = 10,
  search?: string,
  roles?: string[],
  accountStatus?: string,
  sortBy?: string
): Promise<ParsedPaginatedData> => {
  const config = { withCredentials: true };
  try {
    const params = new URLSearchParams();
    params.append("page", page.toString());
    params.append("page_size", pageSize.toString());

    if (search) {
      params.append("search", search);
    }

    if (roles && roles.length > 0) {
      roles.forEach((role) => params.append("roles", role));
    }

    if (accountStatus) {
      params.append("account_status", accountStatus);
    }

    if (sortBy) {
      params.append("sort_by", sortBy);
    }

    const response = await axios.get(
      `${routes.flexAdmin.user.search("", 1, 10).split("?")[0]}?${params.toString()}`,
      config
    );

    if (response && response.data && response.data.data) {
      const { metadata, data } = response.data.data;
      return {
        metadata: {
          currentPage: metadata.current_page - 1, // Convert to 0-based
          pageSize: metadata.page_size,
          totalRecords: metadata.total_records,
          hasNextPage: metadata.has_next_page,
        },
        data: parseTenantUsers(data),
      };
    }

    throw new Error("Invalid response format");
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching tenant users"
    );
    throw error;
  }
};
