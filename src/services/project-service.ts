import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProjectList } from "@/utils/parsing-utils";

/**
 * Metadata parameters for project list request
 * @typedef {Object} ProjectListMetadata
 * @property {number} [page] - Current page number (1-based)
 * @property {number} [pageSize] - Number of items per page
 * @property {string} [search_query] - Search term for filtering projects
 * @property {string} [orgSlugId] - Organization slug ID filter
 * @property {string} [filterStatus] - Project status filter
 * @property {boolean} [updatedAtSort] - Sort by updated_at (true = recent first)
 */

/**
 * Response metadata from backend
 * @typedef {Object} ProjectListResponseMetadata
 * @property {number} current_page - Current page number
 * @property {number} page_size - Items per page
 * @property {number} total_records - Total number of records
 * @property {boolean} has_next_page - Whether there are more pages
 */

/**
 * Parsed response metadata
 * @typedef {Object} ParsedMetadata
 * @property {number} currentPage - Current page number
 * @property {number} pageSize - Items per page
 * @property {number} totalRecords - Total number of records
 * @property {boolean} hasNextPage - Whether there are more pages
 */

/**
 * Fetches paginated project list with filters
 * @param {ProjectListMetadata} metaData - Query parameters for filtering and pagination
 * @returns {Promise<{
 *   data: Project[],
 *   metadata: ParsedMetadata
 * }>} Parsed project list with pagination metadata
 */
export const getProjectListService = async (metaData: any) => {
  try {
    const params = new URLSearchParams();

    if (metaData?.page !== undefined) params.append("page", metaData.page);
    if (metaData?.pageSize !== undefined)
      params.append("page_size", metaData.pageSize);
    if (metaData?.search_query)
      params.append("search_query", metaData.search_query);
    if (metaData?.orgSlugId) params.append("org_slug_id", metaData.orgSlugId);
    if (metaData?.filterStatus)
      params.append("filter_status", metaData.filterStatus);
    if (metaData?.updatedAtSort !== false)
      params.append("updated_at_sort", metaData.updatedAtSort);

    const url = `${routes.flexAdmin.projectListing.list}?${params.toString()}`;
    const response = await axios.get(url);

    // Parse projects, but keep metadata from backend
    return {
      data: parseProjectList(response.data.data),
      metadata: {
        currentPage: response.data.metadata.current_page,
        pageSize: response.data.metadata.page_size,
        totalRecords: response.data.metadata.total_records,
        hasNextPage: response.data.metadata.has_next_page,
      },
    };
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project list"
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
