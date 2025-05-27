import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@trumio/trumio-design-system";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { EditTodoSchema } from "@/schemas/project-schemas";
import { ProjectTodo } from "@/constraints/types/project-types";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { Priority } from "@/constraints/enums/core-enums";

type EditTodoFormFields = {
  name: string;
  priority: Priority;
};

const PRIORITY_OPTIONS = [
  {
    value: Priority.HIGH,
    label: "High Priority",
    icon: <ArrowUp size={14} />,
    color: "bg-error/10 text-error border-error/30",
  },
  {
    value: Priority.MEDIUM,
    label: "Medium Priority",
    icon: <ArrowRight size={14} />,
    color: "bg-orange/10 text-orange border-orange/30",
  },
  {
    value: Priority.LOW,
    label: "Low Priority",
    icon: <ArrowDown size={14} />,
    color: "bg-success/10 text-success border-success/30",
  },
];

interface EditTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  todo: ProjectTodo | null;
  saveEditing: (data: EditTodoFormFields) => void;
  isSaving?: boolean;
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({
  isOpen,
  onClose,
  todo,
  saveEditing,
  isSaving,
}) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setFocus,
  } = useForm<EditTodoFormFields>({
    resolver: yupResolver(EditTodoSchema),
    defaultValues: {
      name: todo?.name || "",
      priority:
        (todo?.priority as EditTodoFormFields["priority"]) || Priority.MEDIUM, // Default to Medium if not provided
    },
  });

  useEffect(() => {
    if (isOpen && todo) {
      reset({
        name: todo.name,
        priority: todo.priority as EditTodoFormFields["priority"],
      });
      setTimeout(() => setFocus("name"), 100);
    }
    // eslint-disable-next-line
  }, [isOpen, todo, reset]);

  const onSubmit = (data: EditTodoFormFields) => {
    saveEditing(data);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogDescription>Update the task details below</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="py-4 space-y-4">
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="What needs to be done?"
                  disabled={isSaving}
                  hasError={!!errors.name}
                  errorMessage={errors.name?.message}
                  className="w-full"
                  onchange={field.onChange}
                />
              )}
            />
            <div>
              <label className="text-sm font-medium mb-2 block">Priority</label>
              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isSaving}
                    >
                      <SelectTrigger className="min-w-30">
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        {PRIORITY_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <span className="flex items-center gap-1">
                              {option.icon}
                              {option.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.priority && (
                      <span className="text-red-500 text-sm">
                        {errors.priority.message}
                      </span>
                    )}
                  </>
                )}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditTodoModal;
