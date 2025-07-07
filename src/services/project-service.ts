import axios from "axios";
import { routes } from "@/utils/api";
import { handleError } from "@/utils/error-utils";
import {
  parsePriorMilestonesFeedback,
  parseProjectList,
  parseProjectTodos,
  parseScrumMeetings,
  parseTalentPlannerInsights,
} from "@/utils/parsing-utils";
import {
  AddTodo,
  ProjectListItem,
  ProjectListMeta,
  ScrumMeeting,
  UpdateTodo,
  PullRequest,
  PullRequestParams,
} from "@/constraints/types/project-types";
import { ParsedPaginatedData } from "@/constraints/types/core-types";
import {
  MeetingAttendanceType,
  ProjectDevelopmentQuality,
  ProjectMeetingAttendanceMeta,
  ProjectMeetingMeta,
  ProjectTask,
  ProjectTaskPlannerMeta,
} from "@/constraints/types/project-details-types";
import {
  parseProject,
  parseProjectTeam,
  parsePullRequests,
  parseProjectPullRequestCounts,
  parseFeedbacks,
  parseMilestones,
  parseMeetingAttendance,
  parseTasks,
  parseMeetingAttendanceStats,
  parseProjectTeamMemberDetails,
  parsePullRequestInsights,
  parseDevelopmentQuality,
  parseMeetingInsights,
} from "@/utils/parsing-utils";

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

/**
 * Fetches detailed information about a specific project.
 * @param {string} projectId - The ID of the project to fetch details for.
 * @returns {Promise<any>} The parsed project details.
 */
export const getprojectDetailService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProject(projectId),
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

/**
 * Fetches the team members associated with a project.
 * @param {string} projectId - The ID of the project to fetch team for.
 * @returns {Promise<any>} The parsed project team data.
 */
export const getProjectTeamService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.team.projectTeam(projectId),
      config
    );
    // const response = mockProjectTeam;
    return parseProjectTeam(response.data);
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
export const createProjectTodoService = async (params: AddTodo) => {
  const config = { withCredentials: true };
  const payload = {
    name: params.name,
    priority: params.priority,
    milestone_id: params.milestoneId,
    project_id: params.projectId,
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
export const getprojectTodoService = async (options: {
  projectId?: string;
  milestoneId?: string;
}) => {
  const config = {
    withCredentials: true,
    params: {
      project_id: options.projectId,
      milestone_id: options.milestoneId,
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
export const updateProjectTodoService = async (updates: UpdateTodo) => {
  const config = { withCredentials: true };
  const payload = {
    name: updates?.name,
    priority: updates?.priority,
    is_checked: updates?.isChecked,
  };
  try {
    const response = await axios.put(
      routes.flexAdmin.todo.updateTodo(updates.todoId),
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
      routes.flexAdmin.todo.deleteTodo(todoId),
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

/**
 * Fetches a paginated list of meetings for a project.
 * @param metaData - Pagination and filter parameters for meetings
 * @returns Promise resolving to paginated meeting data
 */
export const getProjectMeetingService = async (
  metaData: ProjectMeetingMeta
): Promise<ParsedPaginatedData<ScrumMeeting>> => {
  try {
    const params = {
      page: metaData.page,
      page_size: metaData.pageSize,
      search_query: metaData.searchQuery,
    };
    const config = {
      withCredentials: true,
      params,
    };

    const response = await axios.get(
      routes.flexAdmin.project.getProjectMeetings(metaData.projectId),
      config
    );
    return {
      data: parseScrumMeetings(response.data.data.data),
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
      "An unexpected error occurred while fetching project meetings"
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

/**
 * Fetches a paginated list of pull requests for a project.
 * Simulates a 1 second delay and uses mock data for "open" PRs.
 * @param metaData - Pagination and filter parameters
 * @returns Promise resolving to paginated pull request data
 */
export const getProjectPullRequestsService = async (
  metaData: PullRequestParams
): Promise<ParsedPaginatedData<PullRequest>> => {
  try {
    const params = {
      page: metaData.currentPage,
      page_size: metaData.pageSize,
      project_id: metaData.pageSize,
      pull_request_state: metaData.pullRequestState,
      search_query: metaData.searchQuery,
    };
    const config = {
      withCredentials: true,
      params,
    };
    const response = await axios.get(
      routes.flexAdmin.project.getProjectPullRequests(metaData.projectId),
      config
    );

    if (!response?.data?.data) {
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
    return {
      data: parsePullRequests(response.data.data.data),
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
      "An unexpected error occurred while fetching PRs"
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

/**
 * Fetches pull request counts for a project.
 * @param {string} projectId - The ID of the project to fetch PR counts for.
 * @returns {Promise<any>} The parsed pull request counts data.
 */
export const getProjectPullRequestCountsService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getPullRequestCounts(projectId),
      config
    );
    return parseProjectPullRequestCounts(response.data.data[0]);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching PR counts"
    );
  }
};

/**
 * Fetches the download URL for a project document.
 * @param {string} projectId - The ID of the project containing the document.
 * @param {string} fileKey - The unique key identifying the document.
 * @returns {Promise<any>} The document download URL data.
 */
export const getProjectDocumentDownloadUrlService = async (fileKey: string) => {
  const params = {
    file_key: fileKey,
  };
  const config = {
    withCredentials: true,
    params,
  };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getDocumentDownloadUrl,
      config
    );
    return response.data.download_url;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching document download URL"
    );
  }
};

/**
 * Fetches a list of feedbacks for a project.
 * @param projectId - The ID of the project.
 * @returns Promise resolving to feedback data
 */
export const getProjectFeedbackService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProjectFeedbacks(projectId),
      config
    );
    return parseFeedbacks(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project feedback"
    );
  }
};

/**
 * Fetches a list of milestones for a project.
 * @param projectId - The ID of the project.
 * @returns Promise resolving to milestone data
 */
export const getProjectMilestonesService = async (projectId: string) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProjectMilestones(projectId),
      config
    );
    return parseMilestones(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project milestones"
    );
  }
};

/**
 * Fetches meeting attendance for a project and user.
 * @param {ProjectMeetingAttendanceMeta} metaData - Pagination and filter parameters for meeting attendance.
 * @returns {Promise<ParsedPaginatedData<MeetingAttendance>>} Paginated meeting attendance data.
 */
export const getProjectMeetingAttendanceService = async (
  metaData: ProjectMeetingAttendanceMeta
): Promise<ParsedPaginatedData<MeetingAttendanceType>> => {
  const params = {
    page: metaData.page,
    page_size: metaData.pageSize,
    search_query: metaData.searchQuery,
  };
  const config = { withCredentials: true, params };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getMeetingAttendance(
        metaData.projectId,
        metaData.userId
      ),
      config
    );
    return {
      data: parseMeetingAttendance(response.data.data.data),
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
      "An unexpected error occurred while fetching project meeting attendance"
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

/**
 * Fetches meeting attendance statistics for a project and user.
 * @param {string} projectId - The ID of the project.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<any>} The meeting attendance statistics.
 */
export const getProjectMeetingAttendanceStatsService = async (
  projectId: string,
  userId: string
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getMeetingAttendanceStats(projectId, userId),
      config
    );
    return parseMeetingAttendanceStats(response.data.data[0]);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project meeting attendance stats"
    );
  }
};

/**
 * Fetches the task planner for a project and user.
 * @param {ProjectTaskPlannerMeta} metaData - Pagination and filter parameters for the task planner.
 * @returns {Promise<ParsedPaginatedData<ProjectTask>>} Paginated task planner data.
 */
export const getProjectTaskPlannerService = async (
  metaData: ProjectTaskPlannerMeta
): Promise<ParsedPaginatedData<ProjectTask>> => {
  const params = {
    page: metaData.page,
    page_size: metaData.pageSize,
    search_query: metaData.searchQuery,
  };
  const config = { withCredentials: true, params };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getTaskPlanner(
        metaData.projectId,
        metaData.userId
      ),
      config
    );
    return {
      data: parseTasks(response.data.data.data),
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
      "An unexpected error occurred while fetching project task planner"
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

/**
 * Fetches task planner statistics for a project and user.
 * @param {string} projectId - The ID of the project.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<any>} The task planner statistics.
 */
export const getProjectTaskPlannerStatsService = async (
  projectId: string,
  userId: string
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getTaskPlannerStats(projectId, userId),
      config
    );
    return response.data.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project task planner stats"
    );
  }
};

/**
 * Fetches the details of a team member for a project.
 * @param {string} projectId - The ID of the project.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<any>} The team member details.
 */
export const getProjectTeamMemberDetailsService = async (
  projectId: string,
  userId: string
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getProjectTeamMemberDetails(projectId, userId),
      config
    );
    return parseProjectTeamMemberDetails(response.data.data[0]);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project team member details"
    );
  }
};

/**
 * Fetches development quality data for a specific project and user within a given duration
 * @param projectId - The unique identifier of the project
 * @param userId - The unique identifier of the user
 * @param durationType - The duration type for filtering the data (e.g., 'weekly', 'monthly')
 * @returns Promise that resolves to an array of ProjectDevelopmentQuality objects or null if an error occurs
 * @throws Will throw an error if the API request fails
 */
export const getProjectDevelopmentQualityService = async (
  projectId: string,
  userId: string,
  durationType: string
): Promise<ProjectDevelopmentQuality[] | null> => {
  const params = {
    duration_type: durationType,
  };
  const config = { withCredentials: true, params };
  try {
    const response = await axios.get(
      routes.flexAdmin.developmentQuality.getDevelopmentQuality(
        projectId,
        userId
      ),
      config
    );
    // const response = developmentQuality;
    return parseDevelopmentQuality(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project task planner"
    );
    return null;
  }
};

/**
 * Fetches pull request insights for a specific project, milestone, and user within a date range
 * @param projectId - The unique identifier of the project
 * @param milestoneId - The unique identifier of the milestone
 * @param userId - The unique identifier of the user
 * @param startDate - The start date timestamp for the date range filter
 * @param endDate - The end date timestamp for the date range filter
 * @returns Promise that resolves to parsed pull request insights data
 * @throws Will throw an error if the API request fails
 */
export const getPullRequestInsightsService = async (
  projectId: string,
  milestoneId: string,
  userId: string,
  startDate: number,
  endDate: number
) => {
  const params = {
    start_date: startDate,
    end_date: endDate,
  };
  const config = { withCredentials: true, params };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getPullRequestInsights(
        projectId,
        milestoneId,
        userId
      ),
      config
    );
    // const response = pullRequestMock;
    return parsePullRequestInsights(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching milestone pull request"
    );
  }
};

/**
 * Fetches meeting insights for a specific project, milestone, and user within a date range
 * @param projectId - The unique identifier of the project
 * @param milestoneId - The unique identifier of the milestone
 * @param userId - The unique identifier of the user
 * @param startDate - The start date timestamp for the date range filter
 * @param endDate - The end date timestamp for the date range filter
 * @returns Promise that resolves to parsed meeting insights data
 * @throws Will throw an error if the API request fails
 */
export const getProjectMeetingInsightsService = async (
  projectId: string,
  milestoneId: string,
  userId: string,
  startDate: number,
  endDate: number
) => {
  const params = {
    start_date: startDate,
    end_date: endDate,
  };
  const config = { withCredentials: true, params };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getMeetingInsights(
        projectId,
        milestoneId,
        userId
      ),
      config
    );
    // const response = meetingInsightsMock;
    return parseMeetingInsights(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching project meeting insights"
    );
  }
};

/**
 * Fetches the selected date range for milestone insights
 * @param projectId - The unique identifier of the project
 * @param milestoneId - The unique identifier of the milestone
 * @param userId - The unique identifier of the user
 * @returns Promise that resolves to the selected date range
 */
export const getMilestoneInsightsSelectedDateRangeService = async (
  projectId: string,
  milestoneId: string
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getMilestoneInsightsSelectedDateRange(
        projectId,
        milestoneId
      ),
      config
    );
    return response.data.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching milestone insights selected date range"
    );
  }
};

/**
 * Fetches the talent planner insights for a specific project, milestone, and user
 * @param projectId - The unique identifier of the project
 * @param milestoneId - The unique identifier of the milestone
 * @param userId - The unique identifier of the user
 * @returns Promise that resolves to the talent planner insights data
 * @throws Will throw an error if the API request fails
 */
export const getTalentPlannerInsightsService = async (
  projectId: string,
  milestoneId: string,
  userId: string,
  startDate: number,
  endDate: number
) => {
  const config = {
    withCredentials: true,
    params: {
      start_date: startDate,
      end_date: endDate,
    },
  };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getTalentPlannerInsights(
        projectId,
        milestoneId,
        userId
      ),
      config
    );
    return parseTalentPlannerInsights(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching talent planner insights"
    );
  }
};

/**
 * Fetches the prior milestones feedback for a specific project and milestone
 * @param projectId - The unique identifier of the project
 * @param milestoneId - The unique identifier of the milestone
 * @returns Promise that resolves to the prior milestones feedback data
 * @throws Will throw an error if the API request fails
 */
export const getPriorMilestonesFeedbackService = async (
  projectId: string,
  milestoneId: string
) => {
  const config = { withCredentials: true };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.getPriorMilestonesFeedback(
        projectId,
        milestoneId
      ),
      config
    );
    return parsePriorMilestonesFeedback(response.data.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching prior milestones feedback"
    );
  }
};

/**
 * Exports feedback results for a specific project, feedback type, and milestone
 * @param projectId - The unique identifier of the project
 * @param feedbackType - The type of feedback to export
 * @param milestoneId - The unique identifier of the milestone (optional)
 * @returns Promise that resolves to the exported feedback results data
 * @throws Will throw an error if the API request fails
 */
export const exportFeedbackResultsService = async (
  projectId: string,
  feedbackType: string,
  milestoneId?: string
) => {
  const config = { withCredentials: true, responseType: "blob" as const };
  const params = {
    feedback_type: feedbackType,
    milestone_id: milestoneId,
  };
  try {
    const response = await axios.get(
      routes.flexAdmin.project.exportFeedbackResults(projectId),
      { ...config, params }
    );
    return response;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while exporting feedback results"
    );
  }
};
