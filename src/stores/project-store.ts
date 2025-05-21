import { create } from "zustand";
import {
  ProjectDetailItem,
  ProjectDetailState,
  ProjectDetailStore,
} from "@/constraints/types/project-types";
import { fetchProjectDetailsAction } from "@/actions/project-actions";

const defaultInitialState: ProjectDetailState = {
  project: {} as ProjectDetailItem,
  isLoading: false,
};

export const useProjectStore = create<ProjectDetailStore>((set, get) => ({
  ...defaultInitialState,
  fetchProjectDetails: (projectId: string, options?: { force?: boolean }) => {
    fetchProjectDetailsAction(set, get, projectId, options);
  },
  resetProjectDetails: () => {
    set({ ...defaultInitialState });
  },
}));
