import { create } from "zustand";
import { Talent } from "@/constraints/types/tpm-types";

interface TpmStore {
  talents: Talent[];
  setTalents: (talents: Talent[]) => void;
  clearTalents: () => void;
}

export const useTpmStore = create<TpmStore>((set) => ({
  talents: [],
  setTalents: (talents) => set({ talents }),
  clearTalents: () => set({ talents: [] }),
}));
