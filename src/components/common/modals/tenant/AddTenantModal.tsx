import React, { useEffect } from "react";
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
import SecondaryButton from "../../buttons/SecondaryButton";
import PrimaryButton from "../../buttons/PrimaryButton";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { TenantFormFields } from "@/constraints/types/core-types";
import { AddTenantSchema } from "@/schemas/tenant-schemas";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";

interface AddTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (newTenant: TenantFormFields) => void;
  isAdding: boolean;
}

const AddTenantModal: React.FC<AddTenantModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
  isAdding,
}) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    clearErrors,
  } = useForm<TenantFormFields>({
    resolver: yupResolver(AddTenantSchema),
    defaultValues: {
      name: "",
      orgSlugId: "",
      abbreviation: "",
      deploymentUrl: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset();
      clearErrors();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const handleClose = () => {
    reset();
    clearErrors();
    onOpenChange(false);
  };

  const onSubmitForm = async (data: TenantFormFields) => {
    try {
      await onAdd(data);
      reset();
      onOpenChange(false);
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to Add Tenant");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Tenant</DialogTitle>
          <DialogDescription>
            Create a new tenant and configure its database connection
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name">Tenant Name</Label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter name"
                    onchange={field.onChange}
                    disabled={isAdding}
                    hasError={!!errors.name}
                    errorMessage={errors.name?.message}
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="orgSlugId">Organization Slug ID</Label>
              <Controller
                name="orgSlugId"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter Org slug id"
                    disabled={isAdding}
                    onchange={field.onChange}
                    hasError={!!errors.orgSlugId}
                    errorMessage={errors.orgSlugId?.message}
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="abbreviation">Abbreviation</Label>
              <Controller
                name="abbreviation"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter abbreviation"
                    disabled={isAdding}
                    onchange={field.onChange}
                    hasError={!!errors.abbreviation}
                    errorMessage={errors.abbreviation?.message}
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deploymentUrl">Deployment URL</Label>
              <Controller
                name="deploymentUrl"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter Deployment Url"
                    onchange={field.onChange}
                    disabled={isAdding}
                    hasError={!!errors.deploymentUrl}
                    errorMessage={errors.deploymentUrl?.message}
                  />
                )}
              />
            </div>
          </div>
          <DialogFooter className="mt-6 gap-x-3">
            <SecondaryButton onClick={handleClose} disabled={isAdding}>
              Cancel
            </SecondaryButton>
            <PrimaryButton disabled={isAdding}>
              {isAdding ? "Adding..." : "Add Tenant"}
            </PrimaryButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddTenantModal;
