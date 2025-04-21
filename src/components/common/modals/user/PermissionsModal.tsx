import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

// Permissions Modal Component
interface PermissionsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  permissions: string[];
}

const PermissionsModal: React.FC<PermissionsModalProps> = ({
  isOpen,
  onOpenChange,
  userName,
  permissions,
}) => {
  const groupPermissionsByResource = (permissions: string[]) => {
    const grouped: Record<string, string[]> = {};

    permissions.forEach((permission) => {
      const [resource, action] = permission.split(".");
      if (!grouped[resource]) {
        grouped[resource] = [];
      }
      grouped[resource].push(action);
    });

    return grouped;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>User Permissions - {userName}</DialogTitle>
          <DialogDescription>
            Detailed view of permissions assigned to this user
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4 max-h-[60vh] overflow-y-auto">
          {Object.entries(groupPermissionsByResource(permissions)).map(
            ([resource, actions]) => (
              <div key={resource} className="border rounded-md p-3">
                <h3 className="font-medium text-lg capitalize mb-2">
                  {resource}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {actions.map((action) => (
                    <Badge key={action} className="capitalize">
                      {action}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PermissionsModal;
