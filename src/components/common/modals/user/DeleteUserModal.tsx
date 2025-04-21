import React from "react";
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
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import RoleBadge from "@/components/common/badges/RoleBadge";

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
}

interface DeleteUserModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onConfirm: (userId: number) => void;
}

const DeleteUserModal: React.FC<DeleteUserModalProps> = ({
  isOpen,
  onOpenChange,
  user,
  onConfirm,
}) => {
  const handleConfirm = () => {
    if (user) {
      onConfirm(user.id);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertCircle size={18} />
            Confirm User Deletion
          </DialogTitle>
          <DialogDescription>
            This action cannot be undone. Are you sure you want to delete this
            user?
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
          <Button variant="destructive" onClick={handleConfirm}>
            Delete User
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteUserModal;
