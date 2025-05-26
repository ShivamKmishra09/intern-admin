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
  fetchProjectTodosAction,
  createProjectTodoAction,
  updateProjectTodoAction,
  deleteProjectTodoAction,
} from "@/actions/project-actions";

const defaultInitialState: ProjectDetailState = {
  project: {} as ProjectDetailItem,
  teamMembers: [] as TeamMember[],
  isLoading: false,
  isTeamLoading: false,
  projectTodos: {
    data: [],
    isLoading: false,
  },
  milestoneTodos: [],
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
  fetchProjectTodos: (
    projectId: string | null,
    milestoneId?: string | null,
    options?: { force?: boolean }
  ) => {
    fetchProjectTodosAction(set, get, projectId, milestoneId, options);
  },
  createProjectTodo: (todo) => {
    createProjectTodoAction(set, get, todo);
  },
  updateProjectTodo: (update) => {
    updateProjectTodoAction(set, get, update);
  },
  deleteProjectTodo: (
    todoId: string,
    projectId: string,
    milestoneId?: string | null
  ) => deleteProjectTodoAction(set, get, todoId, projectId, milestoneId),
}));
