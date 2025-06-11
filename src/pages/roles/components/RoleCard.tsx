import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Shield } from "react-feather";
import { RoleCardProps } from "@/constraints/types/role-types";

export const RoleCard: React.FC<RoleCardProps> = ({
  role,
  onEdit,
  onDelete,
  onViewPermissions,
}) => {
  return (
    <Card className="bg-white overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-lg">{role.displayName}</h3>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {role.usersCount} {role.usersCount === 1 ? `user` : `users`}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1">{role.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm text-gray-500">
            {role.permissionsCount}{" "}
            {role.permissionsCount === 1 ? "permission" : "permissions"}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
              onClick={() => onViewPermissions(role)}
            >
              <Shield size={14} className="mr-1" />
              Permissions
            </Button>
            <Button variant="outline" size="sm" onClick={() => onEdit(role)}>
              <Edit size={14} className="mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => onDelete(role)}
            >
              <Trash2 size={14} className="mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
