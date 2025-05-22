import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProjectList } from "@/utils/parsing-utils";
import {
  ProjectListItem,
  ProjectListMeta,
} from "@/constraints/types/project-types";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { parseProject, parseProjectTeam } from "@/utils/parsing-utils";

/**
 * Fetch a paginated list of projects.
 * @param {Object} metaData - Query params for filtering and pagination.
 * @returns {Promise<{data: Project[], metadata: {currentPage: number, pageSize: number, totalRecords: number, hasNextPage: boolean}}>}
 */
export const getProjectListService = async (
  metaData: ProjectListMeta
): Promise<ParsedPaginatedData<ProjectListItem>> => {
  try {
    const params = {
      page: metaData.page,
      page_size: metaData.pageSize,
      search_query: metaData.searchQuery,
      filter_status: metaData.filterStatus,
    };
    const config = {
      withCredentials: true,
      params,
    };

    const response = await axios.get(
      routes.flexAdmin.projectListing.list,
      config
    );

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

export const getprojectDetailService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProject.replace(":projectId", projectId),
      config
    );
    // console.log(response.data)
    return parseProject(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project details"
    );
  }
};

export const getProjectTeamService = async (projectId: string) => {
  try {
    const response = await axios.get(
      routes.flexAdmin.team.projectTeam.replace(":projectId", projectId)
    );
    return parseProjectTeam(response.data.data.members);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project team"
    );
  }
};
