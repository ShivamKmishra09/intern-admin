import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckSquare } from "lucide-react";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  // DragEndEvent,
} from "@dnd-kit/core";
import {
  // arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import DeleteConfirmationModal from "@/components/common/modals/DeleteConfirmationModal";
import EditTodoModal from "@/components/common/modals/todo/EditTodoModal";
import FilterDropdown from "./components/FilterDropdown";
import EmptyTodoState from "./components/EmptyTodoState";
import SortableTodoItem from "./components/SortableTodoItem";
import AddTodoForm from "./components/AddTodoForm";
import TodoProgress from "./components/TodoProgress";
import SearchInput from "./components/SearchInput";
import { CustomAccordion } from "@trumio/trumio-design-system";
import { AccordionType } from "@/constraints/enums/core-enums";
import { ProjectTodo } from "@/constraints/types/project-types";
import { useProjectStore } from "@/stores/project-store";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import {
  Priority,
  ProjectTodoStatus,
  ProjectTodoSortBy,
} from "@/constraints/enums/core-enums";
import { StatusBadge } from "@trumio/trumio-design-system";

const ProjectTodosTab: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  // Store selectors - only using active features
  const {
    todos,
    fetchProjectTodos,
    createProjectTodo,
    updateProjectTodo,
    deleteProjectTodo,
  } = useProjectStore();

  const [editingTodo, setEditingTodo] = useState<ProjectTodo | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [todoToDelete, setTodoToDelete] = useState<ProjectTodo | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<ProjectTodoSortBy>(
    ProjectTodoSortBy.DEFAULT
  );
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Fetch project-level todos
    fetchProjectTodos(project.id);

    (project.milestones || []).forEach((milestone) => {
      fetchProjectTodos(project.id, milestone.id);
    });
  }, [project.id, project.milestones?.length, fetchProjectTodos]);

  // DnD sensors setup
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const confirmDeleteTodo = (todo: ProjectTodo) => {
    setTodoToDelete(todo);
    setIsDeleteDialogOpen(true);
  };

  const openEditDialog = (todo: ProjectTodo) => {
    setEditingTodo(todo);
    setIsEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingTodo(null);
  };

  // Filtering and sorting functions
  const sortTodos = (todos: ProjectTodo[]) => {
    const todosCopy = [...todos];
    const sortStrategies = {
      [ProjectTodoSortBy.PRIORITY]: () =>
        todosCopy.sort((a, b) => {
          const priorityOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };
          return (
            priorityOrder[a.priority as keyof typeof priorityOrder] -
            priorityOrder[b.priority as keyof typeof priorityOrder]
          );
        }),
      [ProjectTodoSortBy.DATE]: () =>
        todosCopy.sort((a, b) => b.createdAt - a.createdAt),
      [ProjectTodoSortBy.DEFAULT]: () => todosCopy,
    };
    return sortStrategies[sortOrder]();
  };

  const filterTodos = (todos: ProjectTodo[]) => {
    return sortTodos(
      todos.filter((todo) => {
        const matchesSearch = todo.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const matchesPriority =
          priorityFilter === ProjectTodoStatus.ALL ||
          todo.priority === priorityFilter;
        const matchesStatus =
          statusFilter === ProjectTodoStatus.ALL ||
          (statusFilter === ProjectTodoStatus.COMPLETED && todo.isChecked) ||
          (statusFilter === ProjectTodoStatus.PENDING && !todo.isChecked);
        return matchesSearch && matchesPriority && matchesStatus;
      })
    );
  };

  const handleCreateTodo = () => {
    setShowForm(true);
  };

  // Priority filter options
  const priorityOptions = [
    {
      value: Priority.HIGH,
      label: Priority.HIGH,
      badge: <StatusBadge label={Priority.HIGH} type="expired" />,
    },
    {
      value: Priority.MEDIUM,
      label: Priority.MEDIUM,
      badge: <StatusBadge label={Priority.MEDIUM} type="invitation-sent" />,
    },
    {
      value: Priority.LOW,
      label: Priority.LOW,
      badge: <StatusBadge label={Priority.LOW} type="active" />,
    },
  ];

  // Status filter options
  const statusOptions = [
    { value: ProjectTodoStatus.COMPLETED, label: ProjectTodoStatus.COMPLETED },
    { value: ProjectTodoStatus.PENDING, label: ProjectTodoStatus.PENDING },
  ];

  // Sort options
  const sortOptions = [
    { value: ProjectTodoSortBy.PRIORITY, label: ProjectTodoSortBy.PRIORITY },
    { value: ProjectTodoSortBy.DATE, label: ProjectTodoSortBy.DATE },
  ];

  const handleAddTodo = (
    data: { name: string; priority: Priority },
    milestoneId?: string
  ) => {
    createProjectTodo({
      name: data.name,
      priority: data.priority,
      milestoneId,
      projectId: project.id,
    });
  };

  const handleEditTodo = (data: { name?: string; priority?: Priority }) => {
    if (editingTodo) {
      updateProjectTodo({
        todoId: editingTodo.id,
        name: data.name || editingTodo.name,
        priority: data.priority || editingTodo.priority,
        milestoneId: editingTodo?.milestoneId ?? undefined,
        projectId: project.id,
      });
      closeEditDialog();
    }
  };

  const handleToggleTodoCompletion = (
    id: string,
    isChecked: boolean,
    milestoneId?: string
  ) => {
    updateProjectTodo({
      todoId: id,
      isChecked: !isChecked,
      milestoneId: milestoneId ?? undefined,
      projectId: project.id,
    });
  };
  const handleDeleteTodo = () => {
    if (todoToDelete) {
      deleteProjectTodo(
        todoToDelete.id,
        project.id,
        todoToDelete?.milestoneId ?? undefined
      );
      setTodoToDelete(null);
      setIsDeleteDialogOpen(false);
    }
  };

  // Get project and milestone todos
  const projectTodos = todos.find((todo) => !todo.milestoneId);
  const milestoneTodos = todos.filter((todo) => todo.milestoneId);
  // Get filtered project todos
  const filteredProjectTodos = filterTodos(projectTodos?.data || []);
  const completedProjectTodos = filteredProjectTodos.filter(
    (todo) => todo.isChecked
  ).length;

  // Milestone sections with filtered todos
  const sortedMilestoneSections = (project.milestones || [])
    .slice()
    .sort((a, b) => a.sequence - b.sequence)
    .map((milestone) => {
      const milestoneTodoEntry = milestoneTodos.find(
        (m) => m.milestoneId === milestone.id
      );
      const todos = milestoneTodoEntry?.data || [];
      const isLoading = milestoneTodoEntry?.isLoading || false;
      const filteredTodos = filterTodos(todos);
      return {
        milestone,
        todos: filteredTodos,
        isLoading,
        completedCount: filteredTodos.filter((todo) => todo.isChecked).length,
        totalCount: filteredTodos.length,
      };
    });

  const renderProgressIndicator = (completed: number, total: number) => {
    if (total === 0) {
      return (
        <div className="flex items-center gap-2">
          <StatusBadge label="No todos" type="deactivated" />
        </div>
      );
    }
    return <TodoProgress completed={completed} total={total} />;
  };

  const milestoneSections = sortedMilestoneSections.map(
    ({ milestone, todos, isLoading, completedCount, totalCount }) => ({
      value: milestone.id,
      trigger: (
        <div className="flex items-center justify-between w-full">
          <span className="flex items-center gap-2">
            {milestone.name}
            <StatusBadge
              label={`Milestone ${milestone.sequence}`}
              type="invitation-sent"
            />
          </span>
          <div className="flex items-center gap-2">
            {renderProgressIndicator(completedCount, totalCount)}
          </div>
        </div>
      ),
      content: (
        <>
          {todos.length > 0 && (
            <AddTodoForm onAdd={(data) => handleAddTodo(data, milestone.id)} />
          )}
          {isLoading ? (
            <div className="flex flex-col gap-2 p-4">
              <BoxSkeleton className="h-10 w-full rounded-md" />
              <BoxSkeleton className="h-10 w-full rounded-md" />
              <BoxSkeleton className="h-10 w-full rounded-md" />
            </div>
          ) : todos.length === 0 ? (
            <>
              {showForm && (
                <AddTodoForm
                  onAdd={(data) => handleAddTodo(data, milestone.id)}
                />
              )}
              <EmptyTodoState
                hasTodos={false}
                onCreateTodo={handleCreateTodo}
              />
            </>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              // onDragEnd={handleDragEnd} // Commented out for now
            >
              <SortableContext
                items={todos.map((todo) => todo.id)}
                strategy={verticalListSortingStrategy}
              >
                {todos.map((todo, index) => (
                  <SortableTodoItem
                    key={todo.id}
                    todo={todo}
                    index={index}
                    onToggleCompletion={handleToggleTodoCompletion}
                    confirmDeleteTodo={confirmDeleteTodo}
                    openEditDialog={openEditDialog}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </>
      ),
    })
  );

  const accordionSections = [
    {
      value: "project-todos",
      trigger: (
        <div className="flex items-center justify-between w-full">
          <span>Project Todos</span>
          <div className="flex items-center gap-2">
            {renderProgressIndicator(
              completedProjectTodos,
              filteredProjectTodos.length
            )}
          </div>
        </div>
      ),
      content: (
        <>
          {filteredProjectTodos.length > 0 && (
            <AddTodoForm onAdd={(data) => handleAddTodo(data)} />
          )}
          {projectTodos?.isLoading ? (
            <div className="flex flex-col gap-2 p-4">
              <BoxSkeleton className="h-10 w-full rounded-md" />
              <BoxSkeleton className="h-10 w-full rounded-md" />
              <BoxSkeleton className="h-10 w-full rounded-md" />
            </div>
          ) : filteredProjectTodos.length === 0 ? (
            <>
              {showForm && (
                <AddTodoForm onAdd={(data) => handleAddTodo(data)} />
              )}
              <EmptyTodoState
                hasTodos={false}
                onCreateTodo={handleCreateTodo}
              />
            </>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              // onDragEnd={handleDragEnd} // Commented out for now
            >
              <SortableContext
                items={filteredProjectTodos.map((todo) => todo.id)}
                strategy={verticalListSortingStrategy}
              >
                {filteredProjectTodos.map((todo, index) => (
                  <SortableTodoItem
                    key={todo.id}
                    todo={todo}
                    index={index}
                    onToggleCompletion={handleToggleTodoCompletion}
                    confirmDeleteTodo={confirmDeleteTodo}
                    openEditDialog={openEditDialog}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </>
      ),
    },
    ...milestoneSections,
  ];

  return (
    <Card className="bg-white border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5" />
          Todo List
        </CardTitle>
        <CardDescription>Track and manage project tasks</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
          <div className="flex flex-wrap gap-2 pb-5">
            <FilterDropdown
              label="Priority"
              options={priorityOptions}
              currentValue={priorityFilter}
              onChange={setPriorityFilter}
            />
            <FilterDropdown
              options={statusOptions}
              currentValue={statusFilter}
              onChange={setStatusFilter}
              label="Status"
            />
            <FilterDropdown
              options={sortOptions}
              currentValue={sortOrder}
              onChange={(value) => setSortOrder(value as ProjectTodoSortBy)}
              label="Sort by"
            />
          </div>
        </div>

        <CustomAccordion
          type={AccordionType.MULTIPLE}
          sections={accordionSections}
          itemClassName="p-0 hover:no-underline hover:bg-primary-light/50 transition-colors duration-300 border-b-grey-border"
        />

        <EditTodoModal
          isOpen={isEditDialogOpen}
          onClose={closeEditDialog}
          todo={editingTodo}
          saveEditing={(data) => {
            handleEditTodo(data);
          }}
        />

        <DeleteConfirmationModal
          isOpen={isDeleteDialogOpen}
          onOpenChange={() => setIsDeleteDialogOpen(false)}
          onConfirm={() => handleDeleteTodo()}
          title="Delete Todo"
          description="Are you sure you want to delete this todo? This action cannot be undone."
        />
      </CardContent>
    </Card>
  );
};

export default ProjectTodosTab;
