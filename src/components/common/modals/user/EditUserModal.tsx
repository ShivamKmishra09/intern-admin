import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUserService } from "@/services/user-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

// User type definition based on the backend data structure
type User = {
  id: string;
  name: string;
  email: string;
  roles: string[];
  status: string;
  lastLogin: number;
  permissions: string[][];
  _id: string;
  image_url: string | null;
  created_at: number;
  last_active: number;
  app_roles?: any[]; // Preserve original app_roles with IDs for updates
};

interface EditUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onSave: (updatedUser: User) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({
  isOpen,
  onOpenChange,
  user,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const availableRoles = [
    "Admin",
    "Project Advisor",
    "Tenant Manager",
    "Support Agent",
  ];

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setRoles(user.roles);
      setStatus(user.status);
    }
  }, [user]);

  const handleSave = async () => {
    if (user) {
      setIsLoading(true);
      try {
        console.log("User data : ", user);
        const backendStatus = status === "Active" ? "ACTIVE" : "Inactive";

        let roleIds: string[] = [];
        if (user.app_roles && Array.isArray(user.app_roles)) {
          if (
            user.app_roles.length > 0 &&
            typeof user.app_roles[0] === "object"
          ) {
            roleIds = user.app_roles
              .filter((roleObj: any) =>
                roles.includes(roleObj.display_name || roleObj.role)
              )
              .map((roleObj: any) => roleObj.id);
          } else {
            roleIds = roles;
            console.warn(
              "Using corrupted role data (display names) for user update"
            );
          }
        } else {
          roleIds = roles;
          console.warn(
            "No original app_roles data available, sending display names"
          );
        }

        console.log("Sending role IDs to backend:", roleIds);

        const response = await updateUserService(user.id.toString(), {
          name,
          app_roles: roleIds,
          account_status: backendStatus,
        });

        if (response && response.data.status === "SUCCESS") {
          const updatedUser = {
            ...user,
            name,
            roles,
            status,
          };
          onSave(updatedUser);
          showToastMessage(ToastType.SUCCESS, "User updated successfully");
          onOpenChange(false);
        }
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Failed to update user");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleRoleToggle = (role: string) => {
    if (roles.includes(role)) {
      setRoles(roles.filter((r) => r !== role));
    } else {
      setRoles([...roles, role]);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Update user information and settings
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              readOnly
              className="bg-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label>Roles</Label>
            <div className="flex flex-wrap gap-2">
              {availableRoles.map((role) => (
                <Badge
                  key={role}
                  variant={roles.includes(role) ? "default" : "outline"}
                  className={`cursor-pointer ${roles.includes(role) ? "bg-primary-light text-primary-dark" : ""}`}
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
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={roles.length === 0 || isLoading}
          >
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserModal;
