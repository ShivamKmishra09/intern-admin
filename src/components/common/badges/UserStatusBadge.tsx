import React from "react";
import { Badge } from "@/components/ui/badge";

interface UserStatusBadgeProps {
  status: string;
}

const UserStatusBadge: React.FC<UserStatusBadgeProps> = ({ status }) => {
  const isActive = status === "Active" || status === "ACTIVE";
  return (
    <Badge
      variant={isActive ? "default" : "outline"}
      className={
        isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
      }
    >
      {status}
    </Badge>
  );
};

export default UserStatusBadge;
