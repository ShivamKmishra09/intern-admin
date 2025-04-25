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
  mongoUri: string;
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
  const [showMongoUri, setShowMongoUri] = useState(false);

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

  // Function to mask the password in MongoDB URI
  const maskMongoUri = (uri: string) => {
    try {
      const url = new URL(uri);
      if (url.password) {
        const maskedPassword = "********";
        url.password = maskedPassword;
        return url.toString();
      }
      return uri;
    } catch (error) {
      // If URI parsing fails, use a simple regex approach as fallback
      return uri.replace(/\/\/([^:]+):([^@]+)@/, "//$1:********@");
    }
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
        <div className="mt-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">MongoDB URI</div>
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setShowMongoUri(!showMongoUri)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {showMongoUri ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{showMongoUri ? "Hide" : "Show"} MongoDB URI</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => copyToClipboard(tenant.mongoUri)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Copy size={14} />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Copy MongoDB URI</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <div className="text-sm text-gray-500 mt-1 bg-gray-50 p-2 rounded border font-mono overflow-x-auto">
            {showMongoUri ? tenant.mongoUri : maskMongoUri(tenant.mongoUri)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantCard;
