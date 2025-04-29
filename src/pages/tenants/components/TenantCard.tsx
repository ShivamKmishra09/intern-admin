import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Edit, Eye, EyeOff, Trash2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";
import { UserRole } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

// Tenant type definition based on the mock data structure
interface Tenant {
  id: string;
  name: string;
  createdAt: string;
}

// Tenant Card Component
interface TenantCardProps {
  tenant: Tenant;
  onEdit: (tenant: Tenant) => void;
  onDelete: (tenant: Tenant) => void;
}

const TenantCard: React.FC<TenantCardProps> = ({
  tenant,
  onEdit,
  onDelete,
}) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToastMessage(ToastType.SUCCESS, "Copied to clipboard");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  return (
    <div className="bg-white p-4 rounded-lg mb-4 shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <GenericAvatar name={tenant.name} size="md" />
          <div className="ml-3">
            <h3 className="font-medium">{tenant.name}</h3>
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-1">ID: {tenant.id}</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => copyToClipboard(tenant.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Copy size={14} />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Copy ID</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(tenant)}
                  className="h-8 w-8 p-0"
                >
                  <Edit size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Edit Tenant</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <PermissionWrapper allowedPermissions={["tenants.delete"]}>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(tenant)}
                    className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Delete Tenant</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </PermissionWrapper>
        </div>
      </div>

      <div className="mt-3">
        <div className="text-sm text-gray-500 flex justify-between">
          <span>Created: {formatDate(tenant.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default TenantCard;
