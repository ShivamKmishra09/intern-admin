import React from "react";
import { Plus } from "lucide-react";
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
import { AddTodoSchema } from "@/schemas/project-schemas";
import { Priority } from "@/constraints/enums/core-enums";

type AddTodoFormFields = {
  name: string;
  priority: Priority;
};

const PRIORITY_OPTIONS = [
  { value: Priority.LOW, label: Priority.LOW },
  { value: Priority.MEDIUM, label: Priority.MEDIUM },
  { value: Priority.HIGH, label: Priority.HIGH },
];

const AddTodoForm: React.FC<{
  onAdd: (data: AddTodoFormFields) => void;
  isLoading?: boolean;
}> = ({ onAdd, isLoading }) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<AddTodoFormFields>({
    resolver: yupResolver(AddTodoSchema),
    defaultValues: {
      name: "",
      priority: Priority.MEDIUM, // Default priority
    },
  });

  const onSubmit = (data: AddTodoFormFields) => {
    onAdd(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex gap-2 items-start pb-2"
    >
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            placeholder="Add a new todo..."
            onchange={field.onChange}
            disabled={isLoading}
            hasError={!!errors.name}
            errorMessage={errors.name?.message}
            className="flex-1"
          />
        )}
      />
      <Controller
        name="priority"
        control={control}
        render={({ field }) => (
          <>
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={isLoading}
            >
              <SelectTrigger className="min-w-30">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                {PRIORITY_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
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
      <Button
        type="submit"
        className="flex items-center gap-1 bg-primary hover:bg-primary/90"
        disabled={isLoading}
      >
        <Plus size={16} />
        Add
      </Button>
    </form>
  );
};

export default AddTodoForm;
