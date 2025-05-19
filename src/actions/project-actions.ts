import { ProjectState, ProjectStore } from "@/constraints/types/project-types";
import { getProjectListService } from "@/services/project-service";
import { isEmpty } from "lodash";

export const populateProjectListAction = async (
  set: (state: Partial<ProjectState>) => void,
  get: () => ProjectStore,
  options?: { force?: boolean },
  metaData?: any
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.projectList) && !options?.force) return;

  set({ isProjectListLoading: true });

  const { data, metadata } = await getProjectListService(metaData);
  set({
    isProjectListLoading: false,
    projectList: data,
    projectListMetadata: metadata,
  });
};
