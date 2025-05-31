import {
  AddTodo,
  ProjectDetailState,
  ProjectDetailStore,
  UpdateTodo,
} from "@/constraints/types/project-types";
import {
  getprojectDetailService,
  getProjectTeamService,
  getprojectTodoService,
  createProjectTodoService,
  updateProjectTodoService,
  deleteProjectTodoService,
} from "@/services/project-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

export const fetchProjectDetailsAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  projectId: string
): Promise<void> => {
  set({ isLoading: true });
  try {
    const project = await getprojectDetailService(projectId);
    set({ isLoading: false, project });
  } catch (error) {
    set({ isLoading: false });
    showToastMessage(ToastType.ERROR, "Failed to fetch project details");
  }
};

export const fetchProjectTeamDetailsAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  projectId: string
): Promise<void> => {
  set({ isTeamLoading: true });
  try {
    const teamMembers = await getProjectTeamService(projectId);
    set({ isTeamLoading: false, teamMembers });
  } catch (error) {
    set({ isTeamLoading: false });
    showToastMessage(ToastType.ERROR, "Failed to fetch team details");
  }
};

// GET todos
export const fetchProjectTodosAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  projectId?: string,
  milestoneId?: string
): Promise<void> => {
  const store = get();

  const existingTodoIndex = store.todos.findIndex(
    (todoGroup) => todoGroup.milestoneId === milestoneId
  );

  if (existingTodoIndex >= 0) {
    set({
      todos: store.todos.map((todoGroup, index) =>
        index === existingTodoIndex
          ? { ...todoGroup, isLoading: true }
          : todoGroup
      ),
    });
  } else {
    // Add new todo group with loading state
    set({
      todos: [
        ...store.todos,
        {
          milestoneId,
          data: [],
          isLoading: true,
        },
      ],
    });
  }

  try {
    const options = {
      projectId: projectId,
      milestoneId: milestoneId,
    };

    const todos = await getprojectTodoService(options);
    const updatedStore = get(); // Get fresh store state

    // Find the todo group again (in case state changed)
    const currentTodoIndex = updatedStore.todos.findIndex(
      (todoGroup) => todoGroup.milestoneId === milestoneId
    );

    // Update existing todo group with fetched data
    set({
      todos: updatedStore.todos.map((todoGroup, index) =>
        index === currentTodoIndex
          ? {
              milestoneId,
              data: todos || [],
              isLoading: false,
            }
          : todoGroup
      ),
    });
  } catch (error) {
    const errorStore = get();
    const errorTodoIndex = errorStore.todos.findIndex(
      (todoGroup) => todoGroup.milestoneId === milestoneId
    );

    if (errorTodoIndex >= 0) {
      set({
        todos: errorStore.todos.map((todoGroup, index) =>
          index === errorTodoIndex
            ? { ...todoGroup, isLoading: false }
            : todoGroup
        ),
      });
    }
    showToastMessage(ToastType.ERROR, "Failed to fetch todos");
  }
};

// CREATE todo
export const createProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  todo: AddTodo
): Promise<void> => {
  try {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === todo.milestoneId
          ? { ...todoGroup, isLoading: true }
          : todoGroup
      ),
    });
    await createProjectTodoService(todo);
    await fetchProjectTodosAction(set, get, todo.projectId, todo.milestoneId);
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === todo.milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
  } catch (error) {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === todo.milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
    showToastMessage(ToastType.ERROR, "Failed to create todo");
  }
};

// UPDATE todo
export const updateProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  updates: UpdateTodo
): Promise<void> => {
  try {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === updates.milestoneId
          ? { ...todoGroup, isLoading: true }
          : todoGroup
      ),
    });
    await updateProjectTodoService(updates);
    await fetchProjectTodosAction(
      set,
      get,
      updates.projectId,
      updates.milestoneId
    );
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === updates.milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
  } catch (error) {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === updates.milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
    showToastMessage(ToastType.ERROR, "Failed to update todo");
  }
};

// DELETE todo
export const deleteProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  todoId: string,
  projectId?: string,
  milestoneId?: string
): Promise<void> => {
  try {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === milestoneId
          ? { ...todoGroup, isLoading: true }
          : todoGroup
      ),
    });
    await deleteProjectTodoService(todoId);
    await fetchProjectTodosAction(set, get, projectId, milestoneId);
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
  } catch (error) {
    set({
      todos: get().todos.map((todoGroup) =>
        todoGroup.milestoneId === milestoneId
          ? { ...todoGroup, isLoading: false }
          : todoGroup
      ),
    });
    showToastMessage(ToastType.ERROR, "Failed to delete todo");
  }
};
