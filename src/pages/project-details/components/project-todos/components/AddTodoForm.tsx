import React from "react";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Input } from "@trumio/trumio-design-system";
import { Dropdown } from "@trumio/trumio-design-system";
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 items-center">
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
      <div className="flex flex-col gap-2 pb-5">
        <Controller
          name="priority"
          control={control}
          render={({ field }) => (
            <>
              <Dropdown
                label="Priority"
                options={PRIORITY_OPTIONS}
                selected={PRIORITY_OPTIONS.find(
                  (option) => option.value === field.value
                )}
                onChange={(selected) => {
                  if (Array.isArray(selected)) {
                    field.onChange(selected[0]?.value || "");
                  } else {
                    field.onChange(selected?.value || "");
                  }
                }}
              />
              {errors.priority && (
                <span className="text-red-500 text-sm">
                  {errors.priority.message}
                </span>
              )}
            </>
          )}
        />
      </div>
      <PrimaryButton disabled={isLoading}>Add</PrimaryButton>
    </form>
  );
};

export default AddTodoForm;
