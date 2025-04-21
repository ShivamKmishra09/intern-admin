import React from "react";
import { Badge } from "@/components/ui/badge";

interface UserStatusBadgeProps {
  status: string;
}

const UserStatusBadge: React.FC<UserStatusBadgeProps> = ({ status }) => {
  return (
    <Badge
      variant={status === "Active" ? "default" : "outline"}
      className={
        status === "Active"
          ? "bg-green-100 text-green-800"
          : "bg-gray-100 text-gray-800"
      }
    >
      {status}
    </Badge>
  );
};

export default UserStatusBadge;
