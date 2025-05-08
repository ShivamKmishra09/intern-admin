import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { handleError } from "@/utils/error-utils";
import { parseTpmWorkflow } from "@/utils/parsing-utils";
import { routes } from "@/utils/api";
import axios from "axios";

/**
 * Fetches all workflows with pagination support.
 * @param page The page number to fetch (default: 1)
 * @param pageSize The number of items per page (default: 10)
 * @returns A Promise that resolves to an array of workflows.
 * @throws {Error} If the workflow retrieval fails or an unexpected error occurs.
 */
export const getWorkflows = async (page = 1, pageSize = 10) => {
  const config = {
    withCredentials: true,
  };

  try {
    // Fetch workflows from the API
    const response = await axios.get(
      `${routes.tpm.workflows.list}?page=${page}&pageSize=${pageSize}`,
      config
    );

    return response.data;
  } catch (error) {
    handleError(
      error as Error,
      "An unexpected error occurred while fetching workflows"
    );
    return [];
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
): Promise<TpmWorkflow | undefined> => {
  const config = {
    withCredentials: true,
  };

  try {
    const response = await axios.get(
      routes.tpm.workflows.getById(workflowId),
      config
    );

    return parseTpmWorkflow(response.data);
  } catch (error) {
    handleError(
      error as Error,
      `An unexpected error occurred while fetching workflow ${workflowId}`
    );
  }
};
