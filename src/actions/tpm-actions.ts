import { getTalentsByWorkflowId } from "@/services/tpm-service";
import { useTpmStore } from "@/stores/tpm-store";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { Talent } from "@/constraints/types/tpm-types";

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
