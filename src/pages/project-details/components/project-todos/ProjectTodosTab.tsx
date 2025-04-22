import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckSquare,
  Plus,
  Trash2,
  Edit2,
  X,
  Filter,
  Search,
  ChevronDown,
  AlertCircle,
  GripVertical,
  Check,
  Flag,
  Clock,
  ArrowUp,
  ArrowDown,
  ArrowRight,
} from "lucide-react";
import { Project, Todo } from "@/constraints/types/project-types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ToastType } from "@/constraints/enums/core-enums";
import DeleteConfirmationModal from "@/components/common/modals/DeleteConfirmationModal";
import EditTodoModal from "@/components/common/modals/todo/EditTodoModal";

// Priority-related components and utilities
const PriorityBadge = ({ priority }: { priority: string }) => {
  const priorityConfig = {
    High: {
      color: "text-error",
      bgColor: "bg-error/10",
      icon: <ArrowUp size={12} />,
    },
    Medium: {
      color: "text-orange",
      bgColor: "bg-orange/10",
      icon: <ArrowRight size={12} />,
    },
    Low: {
      color: "text-success",
      bgColor: "bg-success/10",
      icon: <ArrowDown size={12} />,
    },
    default: {
      color: "text-gray-500",
      bgColor: "bg-gray-100",
      icon: <Flag size={12} />,
    },
  };

  const { color, bgColor, icon } =
    priorityConfig[priority as keyof typeof priorityConfig] ||
    priorityConfig.default;

  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium flex items-center gap-1 ${color} ${bgColor} border-0`}
    >
      {icon}
      {priority}
    </Badge>
  );
};

const PriorityDropdown = ({
  todoId,
  currentPriority,
  changePriority,
}: {
  todoId: string;
  currentPriority: string;
  changePriority: (id: string, priority: "High" | "Medium" | "Low") => void;
}) => {
  const priorityOptions = [
    { value: "High", color: "text-error", icon: <ArrowUp size={16} /> },
    { value: "Medium", color: "text-orange", icon: <ArrowRight size={16} /> },
    { value: "Low", color: "text-success", icon: <ArrowDown size={16} /> },
  ];

  const currentOption =
    priorityOptions.find((option) => option.value === currentPriority) ||
    priorityOptions[1];

  return (
    <DropdownMenu>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className={`h-8 w-8 p-0 ${currentOption.color}`}
              >
                {currentOption.icon}
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>Change priority</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DropdownMenuContent align="end">
        {priorityOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() =>
              changePriority(todoId, option.value as "High" | "Medium" | "Low")
            }
            className={option.color}
          >
            {option.icon}
            <span className="ml-2">{option.value}</span>
            {currentPriority === option.value && (
              <Check className="ml-2 h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Date formatting component
const DateDisplay = ({ date }: { date: string }) => {
  const formatDate = (date: string) => {
    const todoDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (todoDate.toDateString() === today.toDateString()) {
      return "Today";
    } else if (todoDate.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return todoDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    }
  };

  return (
    <span className="text-xs text-gray-500 flex items-center gap-1">
      <Clock size={12} />
      {formatDate(date)}
    </span>
  );
};

// Action button with tooltip
const ActionButton = ({
  icon,
  label,
  onClick,
  variant = "ghost",
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  variant?: "ghost" | "outline" | "default";
  className?: string;
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            variant={variant}
            onClick={onClick}
            className={`h-8 w-8 p-0 ${className}`}
            aria-label={label}
          >
            {icon}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Filter dropdown component
const FilterDropdown = ({
  label,
  currentValue,
  options,
  onChange,
}: {
  label: string;
  currentValue: string;
  options: { value: string; label: string; badge?: React.ReactNode }[];
  onChange: (value: string) => void;
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter size={16} />
          {label}: {currentValue}
          <ChevronDown size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onChange(option.value)}
          >
            {option.badge && option.badge}
            {option.label}
            {currentValue === option.value && (
              <Check className="ml-2 h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Empty state component
const EmptyTodoState = ({
  hasTodos,
  onCreateTodo,
}: {
  hasTodos: boolean;
  onCreateTodo: () => void;
}) => {
  return (
    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
      <CheckSquare size={48} className="mx-auto mb-4 opacity-30" />
      <p className="font-medium">No todos found</p>
      <p className="text-sm mt-1">
        {hasTodos
          ? "Try adjusting your search or filter criteria"
          : "Add your first todo to get started"}
      </p>
      {!hasTodos && (
        <Button variant="outline" className="mt-4" onClick={onCreateTodo}>
          <Plus size={16} className="mr-2" />
          Create a todo
        </Button>
      )}
    </div>
  );
};

// Todo item component
interface SortableTodoItemProps {
  todo: Todo;
  index: number;
  toggleTodoCompletion: (id: string) => void;
  confirmDeleteTodo: (id: string) => void;
  changePriority: (id: string, priority: "High" | "Medium" | "Low") => void;
  openEditDialog: (todo: Todo) => void;
  project: Project;
}

const SortableTodoItem: React.FC<SortableTodoItemProps> = ({
  todo,
  index,
  toggleTodoCompletion,
  confirmDeleteTodo,
  changePriority,
  openEditDialog,
  project,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1 : 0,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-3 p-3 rounded-md border transition-all ${
        todo.completed
          ? "bg-gray-50 border-gray-200"
          : "bg-white border-gray-200 hover:border-primary"
      }`}
      {...attributes}
    >
      <div
        {...listeners}
        className="flex-shrink-0 mt-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
      >
        <GripVertical size={16} />
      </div>

      <button
        onClick={() => toggleTodoCompletion(todo.id)}
        className={`flex-shrink-0 mt-1 h-5 w-5 rounded border flex items-center justify-center transition-colors ${
          todo.completed
            ? "bg-success border-success text-white"
            : "border-gray-300 hover:border-primary hover:bg-primary/10"
        }`}
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {todo.completed && <Check size={12} />}
      </button>

      <div className="flex-grow min-w-0">
        <div>
          <p
            className={`text-sm ${
              todo.completed ? "text-gray-500 line-through" : "text-gray-800"
            }`}
          >
            {todo.text}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <PriorityBadge priority={todo.priority} />
            <DateDisplay date={todo.createdAt.toString()} />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <ActionButton
          icon={<Edit2 size={16} />}
          label="Edit todo"
          onClick={() => openEditDialog(todo)}
          className="text-primary"
        />

        <ActionButton
          icon={<Trash2 size={16} />}
          label="Delete todo"
          onClick={() => confirmDeleteTodo(todo.id)}
          className="text-error opacity-70 hover:opacity-100"
        />
      </div>
    </div>
  );
};

// Add Todo Form component
const AddTodoForm = ({
  newTodoText,
  setNewTodoText,
  addTodo,
  inputRef,
}: {
  newTodoText: string;
  setNewTodoText: (text: string) => void;
  addTodo: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) => {
  return (
    <div className="flex gap-2">
      <Input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        placeholder="Add a new todo..."
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTodo();
        }}
        className="flex-1"
      />
      <Button
        onClick={addTodo}
        className="flex items-center gap-1 bg-primary hover:bg-primary/90"
      >
        <Plus size={16} />
        Add
      </Button>
    </div>
  );
};

// Progress indicator component
const TodoProgress = ({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) => {
  const completionPercentage = Math.round((completed / total) * 100 || 0);

  const badgeVariants: {
    threshold: number;
    variant: "destructive" | "default" | "secondary" | "outline";
  }[] = [
    { threshold: 30, variant: "destructive" },
    { threshold: 70, variant: "default" },
    { threshold: 101, variant: "secondary" },
  ];

  const badgeVariant =
    badgeVariants.find((b) => completionPercentage < b.threshold)?.variant ||
    "secondary";

  return (
    <div className="flex items-center gap-2">
      <Badge variant="outline" className="font-medium">
        {completed}/{total} completed
      </Badge>
      <Badge variant={badgeVariant} className="font-medium">
        {completionPercentage}%
      </Badge>
    </div>
  );
};

// Search input component
const SearchInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
      <Input
        type="text"
        placeholder="Search todos..."
        className="pl-9 w-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

// Main component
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
