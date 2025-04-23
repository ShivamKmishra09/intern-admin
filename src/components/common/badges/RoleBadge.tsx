import React from "react";
import { Badge } from "@/components/ui/badge";
import { Shield } from "react-feather";

interface RoleBadgeProps {
  role: string;
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const roleClassMap: Record<string, string> = {
    Admin: "bg-purple-100 text-purple-800",
    "Project Advisor": "bg-primary-light text-primary-dark",
    "Tenant Manager": "bg-orange-light/80 text-orange",
  };

  return (
    <Badge
      variant="default"
      className={roleClassMap[role] || "bg-grey/10 text-grey-heading"}
    >
      {role === "Admin" && <Shield size={12} className="mr-1" />}
      {role}
    </Badge>
  );
};

export default RoleBadge;
