import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import SecondaryButton from "../../buttons/SecondaryButton";
import PrimaryButton from "../../buttons/PrimaryButton";
// import { TenantDetails } from "@/constraints/types/core-types";

// Add Tenant Modal Component
interface AddTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (
    // newTenant: Omit<
    //   TenantDetails,
    //   "orgSlugId" | "createdAt" | "updatedAt" | "deploymentUrl" | ""
    // >
    newTenant: { name: string; tenantId: string }
  ) => void;
}

const AddTenantModal: React.FC<AddTenantModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
}) => {
  const [name, setName] = useState("");
  const [tenantId, setTenantId] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    // Simple validation
    if (!name.trim()) {
      setError("Tenant name is required");
      return;
    }

    if (!tenantId.trim()) {
      setError("Tenant ID is required");
      return;
    }

    const newTenant = {
      name: name,
      tenantId: tenantId,
    };

    onAdd(newTenant);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setName("");
    setTenantId("");
    setError("");
  };

  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Tenant</DialogTitle>
          <DialogDescription>
            Create a new tenant and configure its database connection
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm flex items-center">
              <AlertCircle size={16} className="mr-2" />
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Tenant Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Acme Corporation"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tenantId">Tenant ID</Label>
            <Input
              id="tenantId"
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              placeholder="tenant-001-abc"
            />
          </div>
        </div>
        <DialogFooter className="mt-6 gap-x-3">
          <SecondaryButton onClick={() => onOpenChange(false)}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handleAdd}>Add Tenant</PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddTenantModal;
