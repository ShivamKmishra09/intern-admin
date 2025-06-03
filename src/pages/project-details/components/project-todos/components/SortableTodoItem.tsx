import React from "react";
import { Trash2, Edit2, GripVertical, Check } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import PriorityBadge from "./PriorityBadge";
import DateDisplay from "./DateDisplay";
import ActionButton from "./ActionButton";
import { ProjectTodo } from "@/constraints/types/project-types";

interface SortableTodoItemProps {
  todo: ProjectTodo;
  index?: number;
  onToggleCompletion: (
    id: string,
    isChecked: boolean,
    milestoneId?: string
  ) => void;
  confirmDeleteTodo: (todo: ProjectTodo) => void;
  openEditDialog: (todo: ProjectTodo) => void;
}

const SortableTodoItem: React.FC<SortableTodoItemProps> = ({
  todo,
  onToggleCompletion,
  confirmDeleteTodo,
  openEditDialog,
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
  console.log(todo);
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-3 p-3 rounded-md border transition-all ${
        todo.isChecked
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
        onClick={() =>
          onToggleCompletion(todo.id, todo.isChecked, todo.milestoneId)
        }
        className={`flex-shrink-0 mt-1 h-5 w-5 rounded border flex items-center justify-center transition-colors ${
          todo.isChecked
            ? "bg-success border-success text-white"
            : "border-gray-300 hover:border-primary hover:bg-primary/10"
        }`}
        aria-label={todo.isChecked ? "Mark as incomplete" : "Mark as complete"}
      >
        {todo.isChecked && <Check size={12} />}
      </button>

      <div className="flex-grow min-w-0">
        <div>
          <p
            className={`text-sm ${
              todo.isChecked ? "text-gray-500 line-through" : "text-gray-800"
            }`}
          >
            {todo.name}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <PriorityBadge priority={todo.priority} />
            <DateDisplay date={todo.createdAt} />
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
          onClick={() => confirmDeleteTodo(todo)}
          className="text-error opacity-70 hover:opacity-100"
        />
      </div>
    </div>
  );
};

export default SortableTodoItem;
