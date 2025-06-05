import { handleError } from "@/utils/error-utils";
import {
  parseUserDetails,
  parseTenants,
  parseTenant,
  parseUsers,
  parseTenantUsers,
  convertToUserUpdateRequest,
  convertToTenantCreateRequest,
  parseAvatarPresignedUrl,
} from "@/utils/parsing-utils";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import axios from "axios";
import { routes } from "@/utils/api";
import { UpdateTenant } from "@/constraints/types/user-types";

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
 * @param tenantData - The tenant data in camelCase format
 * @returns Created tenant's data.
 */
export const createTenantService = async (tenantData: {
  name: string;
  abbreviation: string;
  orgSlugId: string;
  deploymentUrl: string;
}) => {
  const config = { withCredentials: true };
  const payload = convertToTenantCreateRequest(tenantData);

  try {
    const response = await axios.post(
      routes.flexAdmin.tenant.createTenant,
      payload,
      config
    );
    return parseTenant(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while creating tenant"
    );
    return [];
  }
};

/**
 * Updates an existing tenant.
 * @param updates - The updates to apply to the tenant
 *- The ID of the tenant to update.
 *- The new name for the tenant.
 *- The new deployment URL for the tenant.
 * @returns The updated tenant's data.
 */
export const updateTenantService = async (updates: UpdateTenant) => {
  const config = { withCredentials: true };
  const payload = {
    name: updates.name,
    deployment_url: updates.deploymentUrl,
  };
  try {
    const response = await axios.put(
      routes.flexAdmin.tenant.updateTenant(updates.tenantId),
      payload,
      config
    );
    return parseTenant(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while updating tenant"
    );
    return [];
  }
};

/**
 * Deletes a tenant by its ID.
 * @param tenantId - The ID of the tenant to delete
 * @returns The Axios response or an empty array if an error occurs
 */
export const deleteTenantService = async (tenantId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.delete(
      routes.flexAdmin.tenant.deleteTenant(tenantId),
      config
    );
    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while deleting tenant"
    );
    return [];
  }
};

/**
 * Updates a user's profile information.
 * @param userId - The ID of the user to update
 * @param updateData - The data to update (name, appRoles, userType, accountStatus)
 * @returns The Axios response or undefined if an error occurs
 */
export const updateUserService = async (
  userId: string,
  updateData: {
    name?: string;
    appRoles?: string[];
    userType?: string;
    accountStatus?: string;
  }
) => {
  const config = { withCredentials: true };
  const requestPayload = convertToUserUpdateRequest(updateData);

  try {
    const response = await axios.put(
      routes.flexAdmin.user.update(userId),
      requestPayload,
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
  const config = {
    withCredentials: true,
    params: {
      search: searchTerm,
    },
  };
  try {
    const response = await axios.get(routes.flexAdmin.user.search, config);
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
    const response = await axios.get(routes.flexAdmin.user.search, {
      ...config,
      params: {
        page,
        page_size: pageSize,
        ...(search && { search }),
        ...(roles?.length && { roles }),
        ...(accountStatus && { account_status: accountStatus }),
        ...(sortBy && { sort_by: sortBy }),
      },
    });

    if (response?.data?.data) {
      const { metadata, data } = response.data.data;
      return {
        metadata: {
          currentPage: metadata.current_page,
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
  try {
    const response = await axios.delete(routes.flexAdmin.user.delete(userId), {
      ...config,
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
    const response = await axios.get(routes.flexAdmin.user.search, {
      ...config,
      params: {
        page,
        page_size: pageSize,
        ...(search && { search }),
        ...(roles?.length && { roles }),
        ...(accountStatus && { account_status: accountStatus }),
        ...(sortBy && { sort_by: sortBy }),
      },
    });

    if (response?.data?.data) {
      const { metadata, data } = response.data.data;
      return {
        metadata: {
          currentPage: metadata.current_page,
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

/**
 * Retrieves blob SAS token parameters.
 * @returns A Promise that resolves to the blob SAS token parameters.
 * @throws {Error} If the blob SAS token retrieval fails or an unexpected error occurs.
 */
export const getBlobSasTokenParamsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.user.getSasToken, config);
    const adminSasUrlParams = new URLSearchParams(response.data.data.admin_sas);
    const tenantSasUrlParams = new URLSearchParams(
      response.data.data.tenant_sas
    );

    const formattedAdminSasParams: Record<string, string | null> = {};
    const formattedTenantSasParams: Record<string, string | null> = {};

    adminSasUrlParams.forEach((value, key) => {
      formattedAdminSasParams[key] = value;
    });

    tenantSasUrlParams.forEach((value, key) => {
      formattedTenantSasParams[key] = value;
    });

    return {
      adminSasParams: formattedAdminSasParams,
      tenantSasParams: formattedTenantSasParams,
    };
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching blob SAS token parameters"
    );
  }
};

/**
 * Edits a user's profile information.
 * @param editData - The data to update (name, fileKey)
 * @returns The Axios response or undefined if an error occurs
 */
export const editProfileService = async (editData: {
  name?: string;
  fileKey?: string;
}) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.put(
      routes.flexAdmin.user.editUserProfile,
      {
        name: editData.name,
        file_key: editData.fileKey,
      },
      config
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while editing profile"
    );
  }
};

/**
 * Gets a signed URL or parameters for uploading a user avatar.
 * @param fileName - The name of the file to upload
 * @returns The Axios response or undefined if an error occurs
 */
export const uploadAvatarService = async (fileName: string) => {
  const config = { withCredentials: true, params: { filename: fileName } };
  try {
    const response = await axios.get(
      routes.flexAdmin.user.uploadAvatar,
      config
    );
    return parseAvatarPresignedUrl(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while uploading avatar"
    );
  }
};
