import React from "react";
import { Badge } from "@/components/ui/badge";
import { Shield } from "react-feather";

interface RoleBadgeProps {
  role: string;
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  return (
    <Badge
      variant={role === "Admin" ? "default" : "outline"}
      className={role === "Admin" ? "bg-purple-100 text-purple-800" : ""}
    >
      {role === "Admin" && <Shield size={12} className="mr-1" />}
      {role}
    </Badge>
  );
};

export default RoleBadge;
