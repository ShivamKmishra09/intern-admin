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
import SecondaryButton from "../../buttons/SecondaryButton";
import PrimaryButton from "../../buttons/PrimaryButton";

// Add Tenant Modal Component
interface AddTenantModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (newTenant: Omit<Tenant, "id" | "createdAt">) => void;
}

type Tenant = {
  id: string;
  name: string;
  mongoUri: string;
  createdAt: string;
};

const AddTenantModal: React.FC<AddTenantModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
}) => {
  const [name, setName] = useState("");
  const [mongoUri, setMongoUri] = useState("");
  const [error, setError] = useState("");
  const [showMongoUri, setShowMongoUri] = useState(false);

  const handleAdd = () => {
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

    const newTenant = {
      name,
      mongoUri,
    };

    onAdd(newTenant);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setName("");
    setMongoUri("");
    setError("");
    setShowMongoUri(false);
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
            <div className="flex items-center justify-between">
              <Label htmlFor="mongoUri">MongoDB URI</Label>
              <button
                type="button"
                onClick={() => setShowMongoUri(!showMongoUri)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showMongoUri ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
            <div className="relative">
              <Input
                id="mongoUri"
                value={mongoUri}
                onChange={(e) => setMongoUri(e.target.value)}
                placeholder="mongodb+srv://username:password@cluster.mongodb.net/database"
                type={showMongoUri ? "text" : "password"}
              />
            </div>
            <p className="text-xs text-gray-500">
              Include the full connection string with username, password, and
              database name
            </p>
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
