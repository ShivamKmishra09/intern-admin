import { create } from "zustand";
import {
  ProjectDetailItem,
  ProjectDetailState,
  ProjectDetailStore,
  TeamMember,
  Todos,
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
  todos: [] as Todos[],
};

export const useProjectStore = create<ProjectDetailStore>((set, get) => ({
  ...defaultInitialState,
  fetchProjectDetails: (projectId: string) => {
    fetchProjectDetailsAction(set, projectId);
  },
  fetchProjectTeamDetails: (projectId: string) => {
    fetchProjectTeamDetailsAction(set, projectId);
  },
  resetProjectDetails: () => {
    set({ ...defaultInitialState });
  },
  fetchProjectTodos: (projectId?: string, milestoneId?: string) => {
    fetchProjectTodosAction(set, get, projectId, milestoneId);
  },
  createProjectTodo: (todo) => {
    createProjectTodoAction(set, get, todo);
  },
  updateProjectTodo: (update) => {
    updateProjectTodoAction(set, get, update);
  },
  deleteProjectTodo: (
    todoId: string,
    projectId?: string,
    milestoneId?: string
  ) => deleteProjectTodoAction(set, get, todoId, projectId, milestoneId),
}));
