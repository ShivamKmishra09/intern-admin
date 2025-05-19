import { create } from "zustand";
import {
  ProjectState,
  ProjectStore,
  Projects,
} from "@/constraints/types/project-types";
import { populateProjectListAction } from "@/actions/project-actions";

const defaultInitialState: ProjectState = {
  projectList: [] as Projects[],
  isProjectListLoading: false,
};

export const useProjectStore = create<ProjectStore>((set, get) => ({
  ...defaultInitialState,
  populateProjectList: async (
    options?: { force?: boolean },
    metaData?: any
  ): Promise<void> => {
    await populateProjectListAction(set, get, options, metaData);
  },
  resetStore: () => set({ ...defaultInitialState }),
}));
