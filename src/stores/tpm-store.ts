import { create } from "zustand";
import { Talent, TpmWorkflow } from "@/constraints/types/tpm-types";

interface TalentStatus {
  status: "IN_PROGRESS" | "COMPLETED" | "FAILED";
  progress?: number;
  error?: string;
}

interface TpmStore {
  talents: Talent[];
  talentStatuses: Record<string, TalentStatus>;
  workflow: TpmWorkflow | null;
  setTalents: (talents: Talent[]) => void;
  clearTalents: () => void;
  updateTalentStatus: (talentId: string, status: TalentStatus) => void;
  setWorkflow: (workflow: TpmWorkflow) => void;
  clearWorkflow: () => void;
}

export const useTpmStore = create<TpmStore>((set) => ({
  talents: [],
  talentStatuses: {},
  workflow: null,
  setTalents: (talents) => set({ talents }),
  clearTalents: () => set({ talents: [], talentStatuses: {} }),
  updateTalentStatus: (talentId, status) =>
    set((state) => ({
      talentStatuses: {
        ...state.talentStatuses,
        [talentId]: status,
      },
    })),
  setWorkflow: (workflow) => set({ workflow }),
  clearWorkflow: () => set({ workflow: null }),
}));
