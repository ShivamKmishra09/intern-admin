import {
  TpmWorkflow,
  CreateWorkflowPayload,
  TalentResponse,
  TeamFormationResponse,
} from "@/constraints/types/tpm-types";
import { handleError } from "@/utils/error-utils";
import {
  parseTpmWorkflow,
  convertToWorkflowRequest,
  parseTalents,
  parseTeamFormationResponse,
} from "@/utils/parsing-utils";
import { routes } from "@/utils/api";
import axios from "axios";
import {
  ParsedPaginatedData,
  PaginatedData,
} from "@/constraints/types/core-types";

/**
 * Fetches all workflows with pagination support.
 * @param page The page number to fetch (1-based)
 * @param pageSize The number of items per page (default: 10)
 * @returns A Promise that resolves to paginated workflow data with metadata.
 * @throws {Error} If the workflow retrieval fails or an unexpected error occurs.
 */
export const getWorkflows = async (
  page = 1,
  pageSize = 10
): Promise<ParsedPaginatedData<TpmWorkflow>> => {
  const config = {
    withCredentials: true,
  };

  try {
    // Fetch workflows from the API with pagination
    const response = await axios.get<{
      data: PaginatedData<TpmWorkflow>;
      status: string;
    }>(
      `${routes.tpm.workflows.list}?page=${page}&pageSize=${pageSize}`,
      config
    );

    const { metadata, data } = response.data.data;

    // Parse each workflow in the response
    const parsedWorkflows = data.map((workflow) => parseTpmWorkflow(workflow));

    return {
      data: parsedWorkflows,
      metadata: {
        currentPage: metadata.current_page,
        pageSize: metadata.page_size,
        totalRecords: metadata.total_records,
        hasNextPage: metadata.has_next_page,
      },
    };
  } catch (error) {
    console.error(error);
    handleError(
      error as Error,
      "An unexpected error occurred while fetching workflows"
    );
    return {
      data: [],
      metadata: {
        currentPage: page - 1,
        pageSize,
        totalRecords: 0,
        hasNextPage: false,
      },
    };
  }
};

/**
 * Checks if a workflow name already exists.
 * @param workflowName The name to check
 * @returns A Promise that resolves to a boolean indicating if the name exists.
 * @throws {Error} If the check fails or an unexpected error occurs.
 */
export const checkWorkflowName = async (workflowName: string) => {
  const config = {
    withCredentials: true,
  };

  try {
    const response = await axios.get(
      `${routes.tpm.workflows.checkName}?name=${workflowName}`,
      config
    );

    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while checking workflow name"
    );
    return { exists: false };
  }
};

/**
 * Fetches a workflow by its ID.
 * @param workflowId The ID of the workflow to fetch
 * @returns A Promise that resolves to the workflow.
 * @throws {Error} If the workflow retrieval fails or an unexpected error occurs.
 */
export const getWorkflowById = async (
  workflowId: string
): Promise<{ data: TpmWorkflow; status: string } | undefined> => {
  const config = {
    withCredentials: true,
  };

  try {
    const response = await axios.get<{ data: TpmWorkflow; status: string }>(
      routes.tpm.workflows.getById(workflowId),
      config
    );

    return {
      data: parseTpmWorkflow(response.data.data),
      status: response.data.status,
    };
  } catch (error) {
    console.error(error);
    handleError(
      error as Error,
      `An unexpected error occurred while fetching workflow ${workflowId}`
    );
  }
};

export const createWorkflow = async (
  payload: CreateWorkflowPayload
): Promise<undefined> => {
  const config = {
    withCredentials: true,
  };
  const requestPayload = convertToWorkflowRequest(payload);

  try {
    await axios.post(routes.tpm.workflows.create, requestPayload, config);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while creating workflow"
    );
  }
};

/**
 * Fetches pull request analytics for a project.
 * @param projectId The ID of the project to fetch analytics for
 * @param userId Optional user ID to filter analytics by user
 * @returns A Promise that resolves to the analytics data.
 * @throws {Error} If the analytics retrieval fails or an unexpected error occurs.
 */
export const getPullRequestAnalytics = async (
  projectId: string,
  userId?: string
) => {
  const config = {
    withCredentials: true,
    params: {
      user_id: userId,
    },
  };

  try {
    const response = await axios.get(
      routes.tpm.analytics.getByProjectId(projectId),
      config
    );

    return response.data.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching pull request analytics"
    );
  }
};

export const getWorkflowUploadUrl = async (fileName: string) => {
  const config = {
    withCredentials: true,
    params: {
      filename: fileName,
    },
  };

  try {
    const response = await axios.get(routes.tpm.workflows.getUploadUrl, config);
    return response.data.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while getting upload URL"
    );
  }
};

export const getTalentsByWorkflowId = async (
  workflowId: string
): Promise<TalentResponse> => {
  const config = {
    withCredentials: true,
  };

  try {
    const response = await axios.get(
      routes.tpm.workflows.getTalents(workflowId),
      config
    );
    return parseTalents(response.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while getting talents"
    );
    return {
      data: [],
      status: "ERROR",
    };
  }
};

export const startEvaluation = async (
  workflowId: string,
  selectedTalentIds: string[]
): Promise<void> => {
  const config = {
    withCredentials: true,
  };

  try {
    await axios.put(
      routes.tpm.workflows.startEvaluation(workflowId),
      { selected_talent_ids: selectedTalentIds },
      config
    );
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while starting evaluation"
    );
    throw error;
  }
};

export const startTeamFormation = async (workflowId: string): Promise<void> => {
  const config = {
    withCredentials: true,
  };

  try {
    await axios.put(
      routes.tpm.workflows.startTeamFormation(workflowId),
      {},
      config
    );
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while starting team formation"
    );
    throw error;
  }
};

export const fetchTeamFormationResults = async (
  workflowId: string
): Promise<TeamFormationResponse> => {
  const config = {
    withCredentials: true,
  };
  try {
    const response = await axios.get(
      `${routes.tpm.workflows.getTeamFormationResults(workflowId)}`,
      config
    );
    return parseTeamFormationResponse(response.data);
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching team formation results"
    );
    return {
      data: [],
      status: "ERROR",
    };
  }
};
