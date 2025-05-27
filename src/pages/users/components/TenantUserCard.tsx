import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  Calendar,
  User,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";

// TenantUser type based on API response
export type TenantUser = {
  _id: string;
  id: string;
  email: string;
  email_verified: boolean;
  phone: string;
  phone_verified: boolean;
  country_code: string;
  user_type: string;
  is_flextern: boolean;
  oauth_type: string;
  checkpoint: string;
  retry_count: number;
  last_active: number | null;
  last_login: number | null;
  status: string;
  created_at: number;
  updated_at: number;
  is_deleted: boolean;
  app_roles: Array<{
    id: string;
    name: string;
    user_type: string;
    permission_labels?: any;
  }>;
  roles: string[];
};

interface TenantUserCardProps {
  user: TenantUser;
  formatDate: (timestamp: number) => string;
}

const TenantUserCard: React.FC<TenantUserCardProps> = ({
  user,
  formatDate,
}) => {
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-500 text-white";
      case "INACTIVE":
        return "bg-yellow-500 text-white";
      case "SIGN_UP":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <Card className="bg-white overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="p-4 pb-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 rounded-full p-2">
              <User size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-base truncate max-w-[180px]">
                {user.email}
              </h3>
              <p className="text-xs text-muted-foreground">
                {user.user_type}
                {user.is_flextern && (
                  <span className="ml-1 text-blue-600">(Flextern)</span>
                )}
              </p>
            </div>
          </div>
          <Badge className={`${getStatusBadgeColor(user.status)}`}>
            {user.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-3">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-start gap-2">
            <Calendar size={16} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Created</p>
              <p>{formatDate(user.created_at)}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <User size={16} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Checkpoint</p>
              <p>{user.checkpoint}</p>
            </div>
          </div>
        </div>

        {/* Roles */}
        {user.roles && user.roles.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-muted-foreground mb-2">Roles</p>
            <div className="flex flex-wrap gap-1">
              {user.roles.map((role, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {role}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-muted-foreground mb-2">
            Verification Status
          </p>
          <div className="flex gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1">
                    <Mail size={14} className="text-gray-500" />
                    {user.email_verified ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <XCircle size={16} className="text-red-500" />
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    Email: {user.email_verified ? "Verified" : "Not Verified"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1">
                    <Phone size={14} className="text-gray-500" />
                    {user.phone_verified ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <XCircle size={16} className="text-red-500" />
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    Phone: {user.phone_verified ? "Verified" : "Not Verified"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Last Active */}
        {user.last_active && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-muted-foreground mb-1">Last Active</p>
            <p className="text-sm">{formatDate(user.last_active)}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-3 pt-0 flex justify-end gap-2">
        <PermissionWrapper allowedPermissions={["users.read"]}>
          <Button variant="secondary" size="sm">
            Details
          </Button>
        </PermissionWrapper>
      </CardFooter>
    </Card>
  );
};

export default TenantUserCard;
