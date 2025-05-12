import React, { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";
import { useRoleStore } from "@/stores/roles-store";
import GenericSpinner from "../../spinners/GenericSpinner";

interface AddUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (email: string, roles: string[]) => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
}) => {
  // const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<string[]>([]);
  // const [status, setStatus] = useState("Active");
  const [error, setError] = useState("");

  const availableRoles = useRoleStore((state) => state.roles);
  const isRolesLoading = useRoleStore((state) => state.isRolesLoading);
  const populateRoles = useRoleStore((state) => state.populateRoles);

  useEffect(() => {
    if (isOpen) {
      populateRoles();
      console.log("Available Roles: ", availableRoles);
    }
  }, [isOpen]);

  const handleAdd = () => {
    // Simple validation
    // if (!name.trim() || !email.trim()) {
    //   setError("Name and email are required");
    //   return;
    // }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      return;
    }

    if (roles.length === 0) {
      setError("Please select at least one role");
      return;
    }

    onAdd(email, roles);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setEmail("");
    setRoles([]);
    setError("");
  };

  const handleRoleToggle = (role: string) => {
    if (roles.includes(role)) {
      setRoles(roles.filter((r) => r !== role));
    } else {
      setRoles([...roles, role]);
    }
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
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create a new user account and set their initial roles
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
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john.doe@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label>Roles</Label>
            <div className="flex flex-wrap gap-2">
              {isRolesLoading && <GenericSpinner />}
              {availableRoles.map((role) => (
                <Badge
                  key={role.id}
                  variant={roles.includes(role.id) ? "default" : "outline"}
                  className={`cursor-pointer ${roles.includes(role.id) ? "bg-primary-light text-primary-dark" : "border-grey-muted text-grey-500"}`}
                  onClick={() => handleRoleToggle(role.id)}
                >
                  {role.name}
                </Badge>
              ))}
            </div>
            {roles.length === 0 && (
              <p className="text-xs text-red-500 mt-1">
                Please select at least one role
              </p>
            )}
          </div>
        </div>
        <DialogFooter className="mt-6">
          <SecondaryButton onClick={() => onOpenChange(false)}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handleAdd} disabled={roles.length === 0}>
            Add User
          </PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModal;
