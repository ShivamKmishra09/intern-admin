import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Todo } from "@/constraints/types/project-types";
import { ArrowDown, ArrowRight, ArrowUp, Check } from "lucide-react";

interface EditTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  todo: Todo | null;
  editingText: string;
  setEditingText: (text: string) => void;
  saveEditing: () => void;
  changePriority: (id: string, priority: "High" | "Medium" | "Low") => void;
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({
  isOpen,
  onClose,
  todo,
  editingText,
  setEditingText,
  saveEditing,
  changePriority,
}) => {
  const [selectedPriority, setSelectedPriority] = useState<
    "High" | "Medium" | "Low"
  >("Medium");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
    if (todo) {
      setSelectedPriority(todo.priority as "High" | "Medium" | "Low");
    }
  }, [isOpen, todo]);

  const handleSave = () => {
    if (todo && selectedPriority !== todo.priority) {
      changePriority(todo.id, selectedPriority);
    }
    saveEditing();
  };

  const priorityOptions = [
    {
      value: "High",
      label: "High Priority",
      icon: <ArrowUp size={14} />,
      color: "bg-error/10 text-error border-error/30",
    },
    {
      value: "Medium",
      label: "Medium Priority",
      icon: <ArrowRight size={14} />,
      color: "bg-orange/10 text-orange border-orange/30",
    },
    {
      value: "Low",
      label: "Low Priority",
      icon: <ArrowDown size={14} />,
      color: "bg-success/10 text-success border-success/30",
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogDescription>Update the task details below</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <Input
            ref={inputRef}
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
            className="w-full"
            placeholder="What needs to be done?"
          />

          <div>
            <label className="text-sm font-medium mb-2 block">Priority</label>
            <div className="grid grid-cols-3 gap-2">
              {priorityOptions.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center gap-1 p-2 rounded-md border cursor-pointer transition-all text-xs ${
                    selectedPriority === option.value
                      ? `${option.color} border-2`
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() =>
                    setSelectedPriority(
                      option.value as "High" | "Medium" | "Low"
                    )
                  }
                >
                  <div
                    className={`rounded-full p-0.5 ${selectedPriority === option.value ? "bg-white/80" : "bg-gray-100"}`}
                  >
                    {option.icon}
                  </div>
                  <span className="font-medium">{option.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditTodoModal;
