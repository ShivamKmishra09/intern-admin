import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@trumio/trumio-design-system";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";
import { useRoleStore } from "@/stores/roles-store";
import GenericSpinner from "../../spinners/GenericSpinner";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler } from "react-hook-form";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

interface AddUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (email: string, roles: string[]) => void;
}

interface AddUserFormData {
  email: string;
  roles: string[];
}

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  roles: yup
    .array()
    .of(yup.string().required())
    .min(1, "Please select at least one role")
    .required("Please select at least one role"),
});

const AddUserModal: React.FC<AddUserModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const availableRoles = useRoleStore((state) => state.roles);
  const isRolesLoading = useRoleStore((state) => state.isRolesLoading);
  const populateRoles = useRoleStore((state) => state.populateRoles);

  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
    watch,
    clearErrors,
  } = useForm<AddUserFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      roles: [],
    },
  });

  useEffect(() => {
    if (isOpen) {
      populateRoles();
      reset();
      clearErrors();
    }
  }, [isOpen]);

  const handleClose = () => {
    reset();
    clearErrors();
    onOpenChange(false);
  };

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const handleRoleToggle = (role: string) => {
    const currentRoles = watch("roles");
    if (currentRoles.includes(role)) {
      setValue(
        "roles",
        currentRoles.filter((r: string) => r !== role)
      );
    } else {
      setValue("roles", [...currentRoles, role]);
    }
  };

  const onSubmitForm: SubmitHandler<AddUserFormData> = async (data) => {
    setIsSubmitting(true);
    try {
      await onAdd(data.email, data.roles);
      reset();
      onOpenChange(false);
    } catch {
      showToastMessage(ToastType.ERROR, "Failed to Add User");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create a new user account and set their initial roles
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="email"
                    placeholder="john.doe@example.com"
                    onchange={field.onChange}
                    hasError={!!errors.email}
                    errorMessage={errors.email?.message}
                    disabled={isSubmitting}
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Roles</Label>
              <Controller
                name="roles"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-2">
                    {isRolesLoading && <GenericSpinner />}
                    {availableRoles.map((role) => (
                      <Badge
                        key={role.id}
                        variant={
                          field.value.includes(role.id) ? "default" : "outline"
                        }
                        className={`cursor-pointer ${field.value.includes(role.id) ? "bg-primary-light text-primary-dark" : "border-grey-muted text-grey-500"}`}
                        onClick={() => handleRoleToggle(role.id)}
                      >
                        {role.displayName}
                      </Badge>
                    ))}
                  </div>
                )}
              />
              {errors.roles && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.roles.message as string}
                </p>
              )}
            </div>
          </div>
          <DialogFooter className="mt-6">
            <SecondaryButton onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </SecondaryButton>
            <PrimaryButton disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add User"}
            </PrimaryButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModal;
