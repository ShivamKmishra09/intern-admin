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
import {
  ToastType,
  UserAccountStatus,
  ServerResponseStatus,
} from "@/constraints/enums/core-enums";
import { UpdateData, User } from "@/constraints/types/user-types";
import { useRoleStore } from "@/stores/roles-store";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import { ACCOUNT_STATUS_DISPLAY } from "@/static/constants/core-constants";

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

  const {
    roles: availableRoles,
    isRolesLoading,
    populateRoles,
  } = useRoleStore();

  useEffect(() => {
    if (isOpen) {
      populateRoles();
    }
  }, [isOpen, populateRoles]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setRoles(user.roles);
      setStatus(user.status);
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    setIsLoading(true);

    try {
      const updateData: UpdateData = {
        name,
        appRoles: getRoleIds(),
      };

      if (status !== user.status) {
        updateData.accountStatus =
          status === "Active"
            ? UserAccountStatus.ACTIVE
            : UserAccountStatus.INACTIVE;
      }

      const response = await updateUserService(user.id, updateData);

      if (!response || response.data.status !== ServerResponseStatus.SUCCESS) {
        showToastMessage(ToastType.ERROR, "Failed to update user");
        return;
      }

      const updatedUser = {
        ...user,
        name,
        roles,
        status,
      };

      onSave(updatedUser);
      showToastMessage(ToastType.SUCCESS, "User updated successfully");
      onOpenChange(false);
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to update user");
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleIds = (): string[] => {
    if (!user?.appRoles || !Array.isArray(user.appRoles)) {
      return [];
    }

    return availableRoles
      .filter((role) => roles.includes(role.displayName))
      .map((role) => role.id);
  };

  const handleRoleToggle = (roleName: string) => {
    setRoles((prev) =>
      prev.includes(roleName)
        ? prev.filter((r) => r !== roleName)
        : [...prev, roleName]
    );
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
              {isRolesLoading ? (
                <div className="flex flex-wrap gap-2">
                  {[...Array(3)].map((_, index) => (
                    <BoxSkeleton key={index} className="h-6 w-20" />
                  ))}
                </div>
              ) : (
                availableRoles.map((role) => (
                  <Badge
                    key={role.id}
                    variant={
                      roles.includes(role.displayName) ? "default" : "outline"
                    }
                    className={`cursor-pointer ${roles.includes(role.displayName) ? "bg-primary-light text-primary-dark" : ""}`}
                    onClick={() => handleRoleToggle(role.displayName)}
                  >
                    {role.displayName}
                  </Badge>
                ))
              )}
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
                <SelectValue>
                  {ACCOUNT_STATUS_DISPLAY[status] || status}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={UserAccountStatus.ACTIVE}>
                  {ACCOUNT_STATUS_DISPLAY[UserAccountStatus.ACTIVE]}
                </SelectItem>
                <SelectItem value={UserAccountStatus.INACTIVE}>
                  {ACCOUNT_STATUS_DISPLAY[UserAccountStatus.INACTIVE]}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!roles.length || isLoading}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserModal;
