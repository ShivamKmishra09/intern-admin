import { handleError } from "@/utils/error-utils";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import axios from "axios";
import { routes } from "@/utils/api";
import { parseRoleDetails, parseRolesList } from "@/utils/parsing-utils";

export interface RolePermission {
  id: string;
  name: string;
  permission: string;
  apis: Array<{
    method: string;
    endpoint: string;
  }>;
}

export interface Role {
  id: string;
  name: string;
  displayName: string;
  description: string;
  usersCount: number;
  permissions: RolePermission[];
  permissionsCount: number;
  createdAt?: number;
  updatedAt?: number;
  isDeleted?: boolean;
  createdBy?: string;
  updatedBy?: string;
}

export interface CreateRolePayload {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
}

export interface UpdateRolePayload {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
}

/**
 * Fetches roles from the backend with pagination.
 * @param page - The page number (default: 1)
 * @param pageSize - Number of items per page (default: 10)
 * @returns The paginated roles data
 */
export const getRolesService = async (
  page: number = 1,
  pageSize: number = 10
): Promise<ParsedPaginatedData<Role>> => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.roles.getRoles, {
      ...config,
      params: {
        page,
        page_size: pageSize,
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
        data: parseRolesList(data),
      };
    }

    throw new Error("Invalid response format");
  } catch (error) {
    handleError(error as Error, "Failed to fetch roles");
    throw error;
  }
};

/**
 * Creates a new role.
 * @param roleData - The role data to create
 * @returns The created role
 */
export const createRoleService = async (
  roleData: CreateRolePayload
): Promise<Role> => {
  const config = { withCredentials: true };
  const payload = {
    name: roleData.name,
    display_name: roleData.displayName,
    description: roleData.description,
    permissions: roleData.permissions,
  };

  try {
    const response = await axios.post(
      routes.flexAdmin.roles.createRole,
      payload,
      config
    );
    return parseRoleDetails(response.data.data);
  } catch (error) {
    handleError(error as Error, "Failed to create role");
    throw error;
  }
};

/**
 * Updates an existing role.
 * @param roleId - The ID of the role to update
 * @param roleData - The updated role data
 * @returns The updated role
 */
export const updateRoleService = async (
  roleId: string,
  roleData: UpdateRolePayload
): Promise<Role> => {
  const config = {
    withCredentials: true,
    params: { role_id: roleId },
  };
  const payload = {
    name: roleData.name,
    display_name: roleData.displayName,
    description: roleData.description,
    permissions: roleData.permissions,
  };

  try {
    const response = await axios.put(
      routes.flexAdmin.roles.getRoles,
      payload,
      config
    );
    return parseRoleDetails(response.data.data);
  } catch (error) {
    handleError(error as Error, "Failed to update role");
    throw error;
  }
};

/**
 * Deletes a role by its ID.
 * @param roleId - The ID of the role to delete
 * @returns The deleted role data
 */
export const deleteRoleService = async (roleId: string): Promise<Role> => {
  const config = {
    withCredentials: true,
    params: { role_id: roleId },
  };
  try {
    const response = await axios.delete(
      routes.flexAdmin.roles.getRoles,
      config
    );
    return parseRoleDetails(response.data.data);
  } catch (error) {
    handleError(error as Error, "Failed to delete role");
    throw error;
  }
};
