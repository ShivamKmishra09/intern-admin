import {
  ProjectDetailState,
  ProjectDetailStore,
} from "@/constraints/types/project-types";
import {
  getprojectDetailService,
  getProjectTeamService,
} from "@/services/project-service";
import { isEmpty } from "lodash";

export const fetchProjectDetailsAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  projectId: string,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.project) && !options?.force) return;

  set({ isLoading: true });

  const project = await getprojectDetailService(projectId);

  set({ isLoading: false, project });
};

export const fetchProjectTeamDetailsAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  projectId: string,
  options?: { force?: boolean }
): Promise<void> => {
  const store = get();

  if (!isEmpty(store.teamMembers) && !options?.force) return;

  set({ isLoading: true });

  const teamMembers = await getProjectTeamService(projectId);

  set({ isLoading: false, teamMembers });
};
