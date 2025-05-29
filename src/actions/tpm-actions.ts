import {
  getTalentsByWorkflowId,
  startEvaluation,
  getWorkflowById,
  startTeamFormation,
} from "@/services/tpm-service";
import { useTpmStore } from "@/stores/tpm-store";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { Talent, TpmWorkflow } from "@/constraints/types/tpm-types";

export const fetchTalentsByWorkflowId = async (
  workflowId: string
): Promise<Talent[]> => {
  try {
    const response = await getTalentsByWorkflowId(workflowId);
    useTpmStore.getState().setTalents(response.data);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch talents:", error);
    showToastMessage(ToastType.ERROR, "Failed to fetch talents");
    return [];
  }
};

export const startTalentEvaluation = async (
  workflowId: string,
  selectedTalentIds: string[]
): Promise<void> => {
  try {
    await startEvaluation(workflowId, selectedTalentIds);
    showToastMessage(ToastType.SUCCESS, "Evaluation started successfully");
  } catch (error) {
    console.error("Failed to start evaluation:", error);
    showToastMessage(ToastType.ERROR, "Failed to start evaluation");
    throw error;
  }
};

export const fetchWorkflowDetails = async (
  workflowId: string
): Promise<TpmWorkflow | null> => {
  try {
    const response = await getWorkflowById(workflowId);
    if (response?.data) {
      useTpmStore.getState().setWorkflow(response.data);
      return response.data;
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch workflow details:", error);
    showToastMessage(ToastType.ERROR, "Failed to fetch workflow details");
    return null;
  }
};

export const startTeamFormationProcess = async (
  workflowId: string
): Promise<void> => {
  try {
    await startTeamFormation(workflowId);
    showToastMessage(ToastType.SUCCESS, "Team formation started successfully");
    // Fetch updated workflow details after starting team formation
    await fetchWorkflowDetails(workflowId);
  } catch (error) {
    console.error("Failed to start team formation:", error);
    showToastMessage(ToastType.ERROR, "Failed to start team formation");
    throw error;
  }
};
