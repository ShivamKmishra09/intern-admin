import React, { useEffect, useState } from "react";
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
import { Label } from "@/components/ui/label";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

// Tenant type definition based on the mock data structure
interface Tenant {
  id: string;
  name: string;
  mongoUri: string;
  createdAt: string;
}

// Edit Tenant Modal Component
interface EditTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tenant: Tenant | null;
  onSave: (updatedTenant: Tenant) => void;
}

const EditTenantModal: React.FC<EditTenantModalProps> = ({
  isOpen,
  onOpenChange,
  tenant,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [mongoUri, setMongoUri] = useState("");
  const [error, setError] = useState("");
  const [showMongoUri, setShowMongoUri] = useState(false);

  useEffect(() => {
    if (tenant) {
      setName(tenant.name);
      setMongoUri(tenant.mongoUri);
    }
  }, [tenant]);

  const handleSave = () => {
    // Simple validation
    if (!name.trim()) {
      setError("Tenant name is required");
      return;
    }

    if (!mongoUri.trim()) {
      setError("MongoDB URI is required");
      return;
    }

    if (!mongoUri.startsWith("mongodb")) {
      setError("Please enter a valid MongoDB URI");
      return;
    }

    if (tenant) {
      const updatedTenant = {
        ...tenant,
        name,
        mongoUri,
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
            <div className="flex items-center justify-between">
              <Label htmlFor="edit-mongoUri">MongoDB URI</Label>
              <button
                type="button"
                onClick={() => setShowMongoUri(!showMongoUri)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showMongoUri ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
            <Input
              id="edit-mongoUri"
              value={mongoUri}
              onChange={(e) => setMongoUri(e.target.value)}
              type={showMongoUri ? "text" : "password"}
            />
            <p className="text-xs text-gray-500">
              Include the full connection string with username, password, and
              database name
            </p>
          </div>
          <div className="space-y-2">
            <Label>Tenant ID</Label>
            <Input value={tenant?.id || ""} readOnly className="bg-gray-100" />
            <p className="text-xs text-gray-500">
              The tenant ID cannot be changed
            </p>
          </div>
        </div>
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditTenantModal;
