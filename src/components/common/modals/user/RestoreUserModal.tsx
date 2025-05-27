import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import RoleBadge from "@/components/common/badges/RoleBadge";
import { updateUserService } from "@/services/user-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

interface RestoreUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onRestore: (userId: string) => void;
}

const RestoreUserModal: React.FC<RestoreUserModalProps> = ({
  isOpen,
  onOpenChange,
  user,
  onRestore,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleRestore = async () => {
    if (user) {
      setIsLoading(true);
      try {
        const response = await updateUserService(user.id.toString(), {
          account_status: "ACTIVE",
        });

        if (response && response.data.status === "SUCCESS") {
          showToastMessage(ToastType.SUCCESS, "User restored successfully");
          onRestore(user.id);
          onOpenChange(false);
        } else {
          showToastMessage(ToastType.ERROR, "Failed to restore user");
        }
      } catch (error) {
        showToastMessage(
          ToastType.ERROR,
          "An error occurred while restoring user"
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-green-600">
            <RefreshCw size={18} />
            Restore User Access
          </DialogTitle>
          <DialogDescription>
            This will restore the user's access to the system. Are you sure you
            want to proceed?
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 p-4 border rounded-md bg-gray-50">
          {user && (
            <div className="flex items-center gap-3">
              <GenericAvatar name={user.name} size="md" />
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {user.roles.map((role, index) => (
                    <RoleBadge key={index} role={role} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleRestore}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700"
          >
            {isLoading ? "Restoring..." : "Restore Access"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RestoreUserModal;
