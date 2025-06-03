import { routes } from "@/utils/api";
import axios from "axios";
import { handleError } from "@/utils/error-utils";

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
