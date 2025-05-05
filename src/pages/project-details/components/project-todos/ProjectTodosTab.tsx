import React, { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckSquare } from "lucide-react";
import { Project, Todo } from "@/constraints/types/project-types";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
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

const ProjectTodosTab: React.FC<{ project: Project }> = ({ project }) => {
  const [todos, setTodos] = useState<Todo[]>(
    project.todos || [
      {
        id: "1",
        text: "Set up project repository",
        completed: true,
        priority: "High",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: "2",
        text: "Create initial wireframes",
        completed: false,
        priority: "Medium",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: "3",
        text: "Implement authentication flow",
        completed: false,
        priority: "High",
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
    ]
  );

  const [newTodoText, setNewTodoText] = useState("");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingText, setEditingText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [todoToDelete, setTodoToDelete] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<"default" | "priority" | "date">(
    "default"
  );
  const newTodoInputRef = useRef<HTMLInputElement | null>(null);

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

  const addTodo = () => {
    if (newTodoText.trim() === "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: newTodoText,
      completed: false,
      priority: "Medium",
      createdAt: new Date(),
    };

    setTodos([...todos, newTodo]);
    setNewTodoText("");
  };

  const confirmDeleteTodo = (id: string) => {
    setTodoToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const deleteTodo = () => {
    if (todoToDelete) {
      setTodos(todos.filter((todo) => todo.id !== todoToDelete));
      setIsDeleteDialogOpen(false);
      setTodoToDelete(null);
    }
  };

  const toggleTodoCompletion = (id: string) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  const openEditDialog = (todo: Todo) => {
    setEditingTodo(todo);
    setEditingText(todo.text);
    setIsEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingTodo(null);
  };

  const saveEditing = () => {
    if (editingText.trim() === "" || !editingTodo) {
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id ? { ...todo, text: editingText } : todo
      )
    );
    closeEditDialog();
  };

  const changePriority = (id: string, priority: "High" | "Medium" | "Low") => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, priority };
        }
        return todo;
      })
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setTodos((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const sortTodos = (todos: Todo[]) => {
    const todosCopy = [...todos];

    const sortStrategies = {
      priority: () =>
        todosCopy.sort((a, b) => {
          const priorityOrder = { High: 0, Medium: 1, Low: 2 };
          return (
            priorityOrder[a.priority as keyof typeof priorityOrder] -
            priorityOrder[b.priority as keyof typeof priorityOrder]
          );
        }),
      date: () =>
        todosCopy.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
      default: () => todosCopy,
    };

    return sortStrategies[sortOrder]();
  };

  const filteredTodos = sortTodos(
    todos.filter((todo) => {
      const matchesSearch = todo.text
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesPriority =
        priorityFilter === "All" || todo.priority === priorityFilter;
      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Completed" && todo.completed) ||
        (statusFilter === "Pending" && !todo.completed);

      return matchesSearch && matchesPriority && matchesStatus;
    })
  );

  const completedCount = todos.filter((todo) => todo.completed).length;

  const focusNewTodoInput = () => {
    if (newTodoInputRef.current) {
      newTodoInputRef.current.focus();
    }
  };

  // Priority filter options
  const priorityOptions = [
    { value: "All", label: "All" },
    {
      value: "High",
      label: "High",
      badge: (
        <Badge variant="destructive" className="mr-2">
          High
        </Badge>
      ),
    },
    {
      value: "Medium",
      label: "Medium",
      badge: (
        <Badge variant="default" className="mr-2">
          Medium
        </Badge>
      ),
    },
    {
      value: "Low",
      label: "Low",
      badge: (
        <Badge variant="secondary" className="mr-2">
          Low
        </Badge>
      ),
    },
  ];

  // Status filter options
  const statusOptions = [
    { value: "All", label: "All" },
    { value: "Completed", label: "Completed" },
    { value: "Pending", label: "Pending" },
  ];

  // Sort options
  const sortOptions = [
    { value: "default", label: "Default" },
    { value: "priority", label: "Priority" },
    { value: "date", label: "Date" },
  ];

  return (
    <div className="space-y-6">
      <Card className="h-full bg-white border-none">
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-primary">
                <CheckSquare size={20} />
                Todo List
              </CardTitle>
              <CardDescription>Track and manage project tasks</CardDescription>
            </div>
            <div className="mt-2 sm:mt-0">
              <TodoProgress completed={completedCount} total={todos.length} />
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <SearchInput value={searchTerm} onChange={setSearchTerm} />
            <div className="flex gap-2 flex-wrap">
              <FilterDropdown
                label="Priority"
                currentValue={priorityFilter}
                options={priorityOptions}
                onChange={setPriorityFilter}
              />

              <FilterDropdown
                label="Status"
                currentValue={statusFilter}
                options={statusOptions}
                onChange={setStatusFilter}
              />

              <FilterDropdown
                label="Sort"
                currentValue={
                  sortOrder.charAt(0).toUpperCase() + sortOrder.slice(1)
                }
                options={sortOptions}
                onChange={(value) =>
                  setSortOrder(value as "default" | "priority" | "date")
                }
              />
            </div>
          </div>

          <div className="mt-4">
            <AddTodoForm
              newTodoText={newTodoText}
              setNewTodoText={setNewTodoText}
              addTodo={addTodo}
              inputRef={newTodoInputRef}
            />
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-2">
            {filteredTodos.length === 0 ? (
              <EmptyTodoState
                hasTodos={todos.length > 0}
                onCreateTodo={focusNewTodoInput}
              />
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filteredTodos.map((todo) => todo.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2">
                    {filteredTodos.map((todo, index) => (
                      <SortableTodoItem
                        key={todo.id}
                        todo={todo}
                        index={index}
                        toggleTodoCompletion={toggleTodoCompletion}
                        confirmDeleteTodo={confirmDeleteTodo}
                        changePriority={changePriority}
                        openEditDialog={openEditDialog}
                        project={project}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Todo Modal */}
      <EditTodoModal
        isOpen={isEditDialogOpen}
        onClose={closeEditDialog}
        todo={editingTodo}
        editingText={editingText}
        setEditingText={setEditingText}
        saveEditing={saveEditing}
        changePriority={changePriority}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={deleteTodo}
        title="Confirm Deletion"
        description="Are you sure you want to delete this todo? This action cannot be undone."
        cancelText="Cancel"
        confirmText="Delete"
      />
    </div>
  );
};

export default ProjectTodosTab;
