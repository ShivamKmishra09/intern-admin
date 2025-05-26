import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import { parseProjectList, parseProjectTodos } from "@/utils/parsing-utils";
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
      data: parseProjectList(response.data.data.data),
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
    return parseProject(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project details"
    );
  }
};

export const getProjectTeamService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.team.projectTeam.replace(":projectId", projectId),
      config
    );
    // const response = mockProjectTeam;
    return parseProjectTeam(response.data.data.members);
    // return parseProjectTeam(response.members);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project team"
    );
  }
};

/**
 * Create a new todo for a project/milestone.
 * @param {string} name - The name of the todo.
 * @param {string} priority - The priority of the todo (e.g., "HIGH").
 * @param {string | null} milestoneId - The milestone ID (nullable).
 * @param {string | null} projectId - The project ID (nullable).
 * @returns {Promise<any>} The created todo response.
 **/
export const createProjectTodoService = async (
  name: string,
  priority: string,
  milestoneId: string | null,
  projectId: string | null
) => {
  const config = { withCredentials: true };
  const payload = {
    name: name,
    priority: priority,
    milestone_id: milestoneId,
    project_id: projectId,
  };
  try {
    const response = await axios.post(
      routes.flexAdmin.todo.createTodo,
      payload,
      config
    );
    if (response.status !== 200) {
      console.error(response.data);
    }
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while creating todo"
    );
    return [];
  }
};

/**
 * Get todos for a project and/or milestone.
 * @param {string | null} projectId - The project ID.
 * @param {string | null} milestoneId - The milestone ID.
 * @returns {Promise<any>} The parsed todos response.
 */
export const getprojectTodoService = async (
  projectId: string | null,
  milestoneId: string | null
) => {
  const config = {
    withCredentials: true,
    params: {
      project_id: projectId,
      milestone_id: milestoneId,
    },
  };

  try {
    const response = await axios.get(routes.flexAdmin.todo.getTodos, config);
    return parseProjectTodos(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching todo detail"
    );
  }
};

/**
 * Update a todo by ID.
 * @param {string} todoId - The ID of the todo to update.
 * @param {Object} updates - The fields to update (name, priority, is_checked).
 * @returns {Promise<any>} The updated todo response.
 */
export const updateProjectTodoService = async (
  todoId: string,
  updates: {
    name?: string;
    priority?: string;
    isChecked?: boolean;
  }
) => {
  const config = { withCredentials: true };
  const payload = {
    name: updates?.name,
    priority: updates?.priority,
    is_checked: updates?.isChecked,
  };
  try {
    const response = await axios.put(
      routes.flexAdmin.todo.updateTodo.replace(":todoId", todoId),
      payload,
      config
    );
    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while updating todo"
    );
    return null;
  }
};

/**
 * Delete a todo by ID.
 * @param {string} todoId - The ID of the todo to delete.
 * @returns {Promise<any>} The delete response.
 */
export const deleteProjectTodoService = async (todoId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.delete(
      routes.flexAdmin.todo.deleteTodo.replace(":todoId", todoId),
      config
    );
    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while deleting todo"
    );
    return null;
  }
};
