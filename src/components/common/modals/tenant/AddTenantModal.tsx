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
  onAdd: (newTenant: {
    name: string;
    orgSlugId: string;
    abbreviation: string;
    deploymentUrl: string;
  }) => void;
  isAdding: boolean;
}

const AddTenantModal: React.FC<AddTenantModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
  isAdding,
}) => {
  const [name, setName] = useState("");
  const [orgSlugId, setOrgSlugId] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [deploymentUrl, setDeploymentUrl] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    // Simple validation
    if (!name.trim()) {
      setError("Tenant name is required");
      return;
    }
    if (!orgSlugId.trim()) {
      setError("Organization Slug ID is required");
      return;
    }
    if (!abbreviation.trim()) {
      setError("Abbreviation is required");
      return;
    }
    if (!deploymentUrl.trim()) {
      setError("Deployment URL is required");
      return;
    }

    const newTenant = {
      name,
      orgSlugId,
      abbreviation,
      deploymentUrl,
    };

    onAdd(newTenant);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setName("");
    setOrgSlugId("");
    setAbbreviation("");
    setDeploymentUrl("");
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
              placeholder="Enter name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orgSlugId">Organization Slug ID</Label>
            <Input
              id="orgSlugId"
              value={orgSlugId}
              onChange={(e) => setOrgSlugId(e.target.value)}
              placeholder="Enter Org slug id"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="abbreviation">Abbreviation</Label>
            <Input
              id="abbreviation"
              value={abbreviation}
              onChange={(e) => setAbbreviation(e.target.value)}
              placeholder="Enter abbreviation"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deploymentUrl">Deployment URL</Label>
            <Input
              id="deploymentUrl"
              value={deploymentUrl}
              onChange={(e) => setDeploymentUrl(e.target.value)}
              placeholder="Enter Deployment Url"
            />
          </div>
        </div>
        <DialogFooter className="mt-6 gap-x-3">
          <SecondaryButton onClick={() => onOpenChange(false)}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handleAdd} disabled={isAdding}>
            Add Tenant
          </PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddTenantModal;
