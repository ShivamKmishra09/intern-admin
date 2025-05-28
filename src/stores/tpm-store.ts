import { create } from "zustand";
import { Talent } from "@/constraints/types/tpm-types";

interface TalentStatus {
  status: "IN_PROGRESS" | "COMPLETED" | "FAILED";
  progress?: number;
  error?: string;
}

interface TpmStore {
  talents: Talent[];
  talentStatuses: Record<string, TalentStatus>;
  setTalents: (talents: Talent[]) => void;
  clearTalents: () => void;
  updateTalentStatus: (talentId: string, status: TalentStatus) => void;
}

export const useTpmStore = create<TpmStore>((set) => ({
  talents: [],
  talentStatuses: {},
  setTalents: (talents) => set({ talents }),
  clearTalents: () => set({ talents: [], talentStatuses: {} }),
  updateTalentStatus: (talentId, status) =>
    set((state) => ({
      talentStatuses: {
        ...state.talentStatuses,
        [talentId]: status,
      },
    })),
}));
