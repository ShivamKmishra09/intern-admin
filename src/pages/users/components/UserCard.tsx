import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Edit,
  Trash2,
  Key,
  ChevronRight,
  Mail,
  Calendar,
  Lock,
} from "react-feather";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import RoleBadge from "@/components/common/badges/RoleBadge";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
// User Status Badge Component
interface StatusBadgeProps {
  status: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <Badge
      variant={status === "ACTIVE" ? "default" : "outline"}
      className={
        status === UserAccountStatus.ACTIVE
          ? "bg-green-100 text-green-800"
          : "bg-gray-100 text-gray-800"
      }
    >
      {status}
    </Badge>
  );
};

import { User } from "@/constraints/types/user-types";
import { UserAccountStatus } from "@/constraints/enums/core-enums";

// User Card Component for Mobile View
interface UserCardProps {
  user: User;
  onViewPermissions: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onViewPermissions,
  onEditUser,
  onDeleteUser,
}) => {
  return (
    <div className="rounded-lg p-4 mb-3 bg-white shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <GenericAvatar
              name={user.name}
              size="md"
              imageUri={user.imageUrl}
            />
            {user.status === UserAccountStatus.RESTRICTED && (
              <div className="absolute -top-1 -right-1 bg-red-100 p-1 rounded-full">
                <Lock size={12} className="text-red-600" />
              </div>
            )}
          </div>
          <div>
            <h3 className="font-medium">{user.name}</h3>
            <div className="flex items-center text-sm text-gray-500">
              <Mail size={12} className="mr-1" />
              {user.email}
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <PermissionWrapper allowedPermissions={["users.update"]}>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onEditUser(user)}
            >
              {user.status === UserAccountStatus.RESTRICTED ? (
                <Lock size={16} className="text-red-600" />
              ) : (
                <Edit size={16} />
              )}
            </Button>
          </PermissionWrapper>
          <PermissionWrapper allowedPermissions={["users.delete"]}>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onDeleteUser(user)}
            >
              <Trash2 size={16} />
            </Button>
          </PermissionWrapper>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <div className="text-xs text-gray-500 mb-1">Roles</div>
          <div className="flex flex-wrap gap-1">
            {(user.roles || []).map((role, index) => (
              <RoleBadge key={index} role={role} />
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Status</div>
          <StatusBadge status={user.status} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-300 pt-3 mt-2">
        <div className="text-xs text-gray-500 flex items-center">
          <Calendar size={12} className="mr-1" />
          Last login: {formatEpochToHumanReadable(user.lastLogin)}
        </div>
        <PermissionWrapper allowedPermissions={["users.permissions.view"]}>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:bg-primary-light hover:text-primary cursor-pointer text-xs flex items-center"
            onClick={() => onViewPermissions(user)}
          >
            <Key size={12} className="mr-1" />
            Permissions
            <ChevronRight size={14} className="ml-1" />
          </Button>
        </PermissionWrapper>
      </div>
    </div>
  );
};

export default UserCard;
export type { UserCardProps };
export type { User } from "@/constraints/types/user-types";
