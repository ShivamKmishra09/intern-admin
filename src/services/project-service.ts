import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProjectList } from "@/utils/parsing-utils";
import {
  ProjectListMeta,
  ProjectListResult,
} from "@/constraints/types/project-types";

/**
 * Fetch a paginated list of projects.
 * @param {Object} metaData - Query params for filtering and pagination.
 * @returns {Promise<{data: Project[], metadata: {currentPage: number, pageSize: number, totalRecords: number, hasNextPage: boolean}}>}
 */
export const getProjectListService = async (
  metaData: ProjectListMeta
): Promise<ProjectListResult> => {
  try {
    const params = new URLSearchParams();

    if (metaData?.page !== undefined)
      params.append("page", String(metaData.page));
    if (metaData?.pageSize !== undefined)
      params.append("page_size", String(metaData.pageSize));
    if (metaData?.search_query)
      params.append("search_query", metaData.search_query);
    if (metaData?.filterStatus)
      params.append("filter_status", metaData.filterStatus);
    // if (metaData?.updatedAtSort !== false)
    //   params.append("updated_at_sort", String(metaData.updatedAtSort));

    const url = `${routes.flexAdmin.projectListing.list}?${params.toString()}`;
    const response = await axios.get(url);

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
