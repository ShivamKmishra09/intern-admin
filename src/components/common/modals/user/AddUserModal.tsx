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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "../../buttons/PrimaryButton";
import SecondaryButton from "../../buttons/SecondaryButton";

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  status: string;
  lastLogin: string;
  permissions: string[];
}

interface AddUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (newUser: Omit<User, "id" | "lastLogin" | "permissions">) => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({
  isOpen,
  onOpenChange,
  onAdd,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<string[]>(["Project Advisor"]);
  const [status, setStatus] = useState("Active");
  const [error, setError] = useState("");

  const availableRoles = [
    "Admin",
    "Project Advisor",
    "Tenant Manager",
    "Support Agent",
  ];

  const handleAdd = () => {
    // Simple validation
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      return;
    }

    if (roles.length === 0) {
      setError("Please select at least one role");
      return;
    }

    const newUser = {
      name,
      email,
      roles,
      status,
    };

    onAdd(newUser);
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setRoles(["Project Advisor"]);
    setStatus("Active");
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
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
            />
          </div>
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
              {availableRoles.map((role) => (
                <Badge
                  key={role}
                  variant={roles.includes(role) ? "default" : "outline"}
                  className={`cursor-pointer ${roles.includes(role) ? "bg-primary-light text-primary-dark" : "border-grey-muted text-grey-500"}`}
                  onClick={() => handleRoleToggle(role)}
                >
                  {role}
                </Badge>
              ))}
            </div>
            {roles.length === 0 && (
              <p className="text-xs text-red-500 mt-1">
                Please select at least one role
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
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
