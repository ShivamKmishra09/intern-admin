import React from "react";
import { PermissionCategoryProps } from "@/constraints/types/role-types";

export const PermissionCategory: React.FC<PermissionCategoryProps> = ({
  category,
  permissions,
  selectedPermissions,
  onChange,
  readOnly = false,
}) => {
  return (
    <div className="mb-4">
      <h3 className="font-medium text-gray-700 mb-2 capitalize">{category}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {permissions.map((permission) => (
          <div key={permission.id} className="flex items-center">
            <input
              type="checkbox"
              id={permission.id}
              checked={selectedPermissions.includes(permission.id)}
              onChange={() => onChange && onChange(permission.id)}
              disabled={readOnly}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor={permission.id}
              className="text-sm text-gray-600"
              title={permission.permission}
            >
              {permission.name}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
