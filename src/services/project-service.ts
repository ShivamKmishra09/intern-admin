import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProjectList } from "@/utils/parsing-utils";
import {
  ProjectListItem,
  ProjectListMeta,
} from "@/constraints/types/project-types";
import { ParsedPaginatedData } from "@/constraints/types/core-types";

/**
 * Fetch a paginated list of projects.
 * @param {Object} metaData - Query params for filtering and pagination.
 * @returns {Promise<{data: Project[], metadata: {currentPage: number, pageSize: number, totalRecords: number, hasNextPage: boolean}}>}
 */
export const getProjectListService = async (
  metaData: ProjectListMeta
): Promise<ParsedPaginatedData<ProjectListItem>> => {
  try {
    const params: Record<string, any> = {};
    if (metaData.page !== undefined) params.page = metaData.page;
    if (metaData.pageSize !== undefined) params.page_size = metaData.pageSize;
    if (metaData.search_query) params.search_query = metaData.search_query;
    if (metaData.filterStatus) params.filter_status = metaData.filterStatus;

    const response = await axios.get(routes.flexAdmin.projectListing.list, {
      params,
    });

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
