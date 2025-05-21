import { create } from "zustand";
import {
  ProjectDetailItem,
  ProjectDetailState,
  ProjectDetailStore,
  TeamMember,
} from "@/constraints/types/project-types";
import {
  fetchProjectDetailsAction,
  fetchProjectTeamDetailsAction,
} from "@/actions/project-actions";

const defaultInitialState: ProjectDetailState = {
  project: {} as ProjectDetailItem,
  teamMembers: [] as TeamMember[],
  isLoading: false,
};

export const useProjectStore = create<ProjectDetailStore>((set, get) => ({
  ...defaultInitialState,
  fetchProjectDetails: (projectId: string, options?: { force?: boolean }) => {
    fetchProjectDetailsAction(set, get, projectId, options);
  },
  fetchProjectTeamDetails: (
    projectId: string,
    options?: { force?: boolean }
  ) => {
    fetchProjectTeamDetailsAction(set, get, projectId, options);
  },
  resetProjectDetails: () => {
    set({ ...defaultInitialState });
  },
}));
