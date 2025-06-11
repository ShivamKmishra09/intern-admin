import { routes } from "@/utils/api";
import axios from "axios";
import { handleError } from "@/utils/error-utils";
import {
  UserActivity,
  UserActivityMeta,
} from "@/constraints/types/dashboard-types";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { parseUserActivity } from "@/utils/parsing-utils";

/**
 * Fetches dashboard statistics from the API.
 * @returns {Promise<StatData[]>} A promise that resolves to an array of dashboard statistics.
 * @throws {Error} If the API request fails or an unexpected error occurs.
 */
export const getDashboardStatsService = async () => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(routes.flexAdmin.dashboard.stats, config);
    return response.data.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching dashboard stats"
    );
  }
};
/**
 * Fetches users activities from the API.
 * @param metaData - The metadata for the user activity.
 * @returns {Promise<ParsedPaginatedData<UserActivity>>} A promise that resolves to a parsed paginated data object containing user activity.
 * @throws {Error} If the API request fails or an unexpected error occurs.
 */

export const getUserActivityService = async (
  metaData: UserActivityMeta
): Promise<ParsedPaginatedData<UserActivity>> => {
  const params = {
    page: metaData.page,
    page_size: metaData.pageSize,
    filter: metaData.filter,
  };
  const config = { withCredentials: true, params };

  try {
    const response = await axios.get(
      routes.flexAdmin.user.getUserActivity,
      config
    );
    return {
      data: parseUserActivity(response.data.data.data),
      metadata: {
        currentPage: response.data.data.metadata.current_page,
        pageSize: response.data.data.metadata.page_size,
        totalRecords: response.data.data.metadata.total_records,
        hasNextPage: response.data.data.metadata.has_next_page,
      },
    };
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching users activities"
    );
    return {
      data: [],
      metadata: {
        currentPage: 0,
        pageSize: 0,
        totalRecords: 0,
        hasNextPage: false,
      },
    };
  }
};
