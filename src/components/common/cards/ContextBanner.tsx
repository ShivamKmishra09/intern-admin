import React from "react";
import { Badge } from "@/components/ui/badge";
import { Shield } from "react-feather";
import { useCoreStore } from "@/stores/core-store";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ContextBannerProps } from "@/constraints/types/dashboard-types";
import { getTextByRoles } from "@/utils/core-utils";

// Context Banner Component
const ContextBanner: React.FC<ContextBannerProps> = ({ selectedTenant }) => {
  const userDetails = useCoreStore((state) => state.userDetails);
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex items-center justify-between">
      <div className="flex items-center">
        {!selectedTenant ? (
          <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white mr-3">
            <Shield size={16} />
          </div>
        ) : (
          <div className="mr-3">
            <GenericAvatar
              // imageUri={selectedTenant?.logo}
              name={selectedTenant?.companyName}
              size="lg"
            />
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold">
            {!selectedTenant
              ? getTextByRoles(userDetails.roles)
              : selectedTenant?.companyName}
          </h2>
          <p className="text-sm text-gray-500">
            {!selectedTenant
              ? "Role"
              : `Tenant ID: ${selectedTenant.orgSlugId}`}
          </p>
        </div>
      </div>
      {selectedTenant && (
        <Badge variant="outline" className="ml-2">
          Active
        </Badge>
      )}
    </div>
  );
};

export default ContextBanner;
