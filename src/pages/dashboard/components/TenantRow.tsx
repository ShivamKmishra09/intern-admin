import React from "react";

import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { TenantRowProps } from "@/constraints/types/dashboard-types";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { Badge } from "@/components/ui/badge";

const TenantRow: React.FC<TenantRowProps> = ({ tenant }) => {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 px-4">
        <div className="flex items-center">
          <div className="mr-2">
            <GenericAvatar
              // imageUri={tenant.logo}
              name={tenant.companyName}
              size="sm"
            />
          </div>
          <span>{tenant.companyName}</span>
        </div>
      </td>
      <td className="py-3 px-4">
        <Badge
          variant="outline"
          className="bg-green-50 text-green-700 border-green-200"
        >
          Active
        </Badge>
      </td>
      <td className="py-3 px-4">{Math.floor(Math.random() * 100) + 10}</td>
      <td className="py-3 px-4">Jan 12, 2023</td>
      <td className="py-3 px-4">
        <SecondaryButton onClick={(e) => console.log("Manage tenant", e)}>
          Manage
        </SecondaryButton>
      </td>
    </tr>
  );
};

export default TenantRow;
