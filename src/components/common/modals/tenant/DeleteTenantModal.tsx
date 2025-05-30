import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle } from "lucide-react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { TenantDetails } from "@/constraints/types/core-types";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";

// Delete Tenant Modal Component
interface DeleteTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tenant: TenantDetails | null;
  onConfirm: (tenantId: string) => void;
}

const DeleteTenantModal: React.FC<DeleteTenantModalProps> = ({
  isOpen,
  onOpenChange,
  tenant,
  onConfirm,
}) => {
  const handleConfirm = () => {
    if (tenant) {
      onConfirm(tenant.id);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertCircle size={18} />
            Confirm Tenant Deletion
          </DialogTitle>
          <DialogDescription>
            This action cannot be undone. All data associated with this tenant
            will be permanently deleted.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 p-4 border-error rounded-md bg-gray-50">
          {tenant && (
            <div className="flex items-center gap-3">
              <GenericAvatar
                name={tenant.name}
                imageUri={tenant.logo}
                size="md"
              />
              <div>
                <p className="font-medium">{tenant.name}</p>
                <p className="text-sm text-gray-500">ID: {tenant.orgSlugId}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Created: {new Date(tenant.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="mt-4 bg-red-50 p-3 rounded-md border border-red-100">
          <p className="text-sm text-red-600">
            Warning: This will delete all data for this tenant and cannot be
            recovered.
          </p>
        </div>
        <DialogFooter className="mt-6">
          <SecondaryButton onClick={() => onOpenChange(false)}>
            Cancel
          </SecondaryButton>
          <PrimaryButton error={true} onClick={handleConfirm}>
            Delete Tenant
          </PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteTenantModal;
