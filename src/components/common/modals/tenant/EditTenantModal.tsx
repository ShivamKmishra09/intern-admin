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
import { TenantDetails } from "@/constraints/types/core-types";
import SecondaryButton from "../../buttons/SecondaryButton";
import PrimaryButton from "../../buttons/PrimaryButton";

// Edit Tenant Modal Component
interface EditTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tenant: TenantDetails | null;
  onSave: (updatedTenant: TenantDetails) => void;
}

const EditTenantModal: React.FC<EditTenantModalProps> = ({
  isOpen,
  onOpenChange,
  tenant,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [deploymentUrl, setDeploymentUrl] = useState("");

  useEffect(() => {
    if (tenant) {
      setName(tenant.name);
      setDeploymentUrl(tenant.deploymentUrl || "");
    }
  }, [tenant]);

  const handleSave = () => {
    // Simple validation
    if (!name.trim()) {
      setError("Tenant name is required");
      return;
    }
    if (!deploymentUrl.trim()) {
      setError("Deployment URL is required");
      return;
    }
    if (tenant) {
      const updatedTenant = {
        ...tenant,
        name,
        deploymentUrl: deploymentUrl.trim() || tenant.deploymentUrl,
      };
      onSave(updatedTenant);
      setError("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Tenant</DialogTitle>
          <DialogDescription>
            Update tenant information and database connection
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
            <Label htmlFor="edit-name">Tenant Name</Label>
            <Input
              id="edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-deployment-url">Deployment URL</Label>
            <Input
              id="edit-deployment-url"
              value={deploymentUrl}
              onChange={(e) => setDeploymentUrl(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Abbreviation</Label>
            <Input
              value={tenant?.abbreviation || ""}
              readOnly
              className="bg-gray-100"
            />
            <p className="text-xs text-gray-500">
              The Abbreviation cannot be changed
            </p>
          </div>
        </div>
        <DialogFooter className="mt-6">
          <SecondaryButton error={true} onClick={() => onOpenChange(false)}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handleSave}>Save</PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditTenantModal;
