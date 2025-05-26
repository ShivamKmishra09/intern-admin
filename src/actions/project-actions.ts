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

  set({ isTeamLoading: true });

  const teamMembers = await getProjectTeamService(projectId);

  set({ isTeamLoading: false, teamMembers });
};

// GET todos
export const fetchProjectTodosAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  projectId: string | null,
  milestoneId?: string | null,
  options?: { force?: boolean }
): Promise<void> => {
  if (!milestoneId) {
    // Project-level todos
    const store = get();
    if (!options?.force && store.projectTodos.data.length > 0) return;

    set({
      projectTodos: { ...store.projectTodos, isLoading: true },
    });

    const todos = await getprojectTodoService(projectId, null);
    set({
      projectTodos: {
        data: todos || [],
        isLoading: false,
      },
    });
    return;
  }
  // Milestone todos
  const store = get();
  const existing = store.milestoneTodos.find(
    (m) => m.milestoneId === milestoneId
  );
  if (!options?.force && existing && existing.data.length > 0) return;

  set({
    milestoneTodos: store.milestoneTodos.map((m) =>
      m.milestoneId === milestoneId ? { ...m, isLoading: true } : m
    ),
  });

  const todos = await getprojectTodoService(projectId, milestoneId);
  set({
    milestoneTodos: [
      ...store.milestoneTodos.filter((m) => m.milestoneId !== milestoneId),
      {
        milestoneId,
        data: todos || [],
        isLoading: false,
      },
    ],
  });
};

// CREATE todo
export const createProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  todo: AddTodo
): Promise<void> => {
  if (todo.milestoneId) {
    // Milestone todo
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === todo.milestoneId ? { ...m, isLoading: true } : m
      ),
    });
    await createProjectTodoService(
      todo.name,
      todo.priority,
      todo.milestoneId,
      todo.projectId ?? null
    );
    await fetchProjectTodosAction(
      set,
      get,
      todo.projectId ?? null,
      todo.milestoneId,
      { force: true }
    );
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === todo.milestoneId ? { ...m, isLoading: false } : m
      ),
    });
    return;
  }
  // Project-level todo
  set({
    projectTodos: { ...get().projectTodos, isLoading: true },
  });
  await createProjectTodoService(
    todo.name,
    todo.priority,
    null,
    todo.projectId ?? null
  );
  await fetchProjectTodosAction(set, get, todo.projectId ?? null, null, {
    force: true,
  });
  set({
    projectTodos: { ...get().projectTodos, isLoading: false },
  });
};

// UPDATE todo
export const updateProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  updates: UpdateTodo
): Promise<void> => {
  if (updates.milestoneId) {
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === updates.milestoneId ? { ...m, isLoading: true } : m
      ),
    });
    await updateProjectTodoService(updates.todoId, updates);
    await fetchProjectTodosAction(set, get, null, updates.milestoneId, {
      force: true,
    });
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === updates.milestoneId ? { ...m, isLoading: false } : m
      ),
    });
    return;
  }
  set({
    projectTodos: { ...get().projectTodos, isLoading: true },
  });
  await updateProjectTodoService(updates.todoId, updates);
  await fetchProjectTodosAction(set, get, updates.projectId ?? null, null, {
    force: true,
  });
  set({
    projectTodos: { ...get().projectTodos, isLoading: false },
  });
};

// DELETE todo
export const deleteProjectTodoAction = async (
  set: (state: Partial<ProjectDetailState>) => void,
  get: () => ProjectDetailStore,
  todoId: string,
  projectId: string,
  milestoneId?: string | null
): Promise<void> => {
  if (milestoneId) {
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === milestoneId ? { ...m, isLoading: true } : m
      ),
    });
    await deleteProjectTodoService(todoId);
    await fetchProjectTodosAction(set, get, projectId, milestoneId, {
      force: true,
    });
    set({
      milestoneTodos: get().milestoneTodos.map((m) =>
        m.milestoneId === milestoneId ? { ...m, isLoading: false } : m
      ),
    });
    return;
  }
  set({
    projectTodos: { ...get().projectTodos, isLoading: true },
  });
  await deleteProjectTodoService(todoId);
  await fetchProjectTodosAction(set, get, projectId, null, { force: true });
  set({
    projectTodos: { ...get().projectTodos, isLoading: false },
  });
};
