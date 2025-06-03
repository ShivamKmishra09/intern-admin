import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCardProps } from "@/constraints/types/dashboard-types";
import { cn } from "@/lib/utils";

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  className,
}) => {
  return (
    <Card className={cn("shadow-card border-grey-border bg-white", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className="text-xs text-gray-500 mt-1">
            <span
              className={change.isPositive ? "text-green-500" : "text-red-500"}
            >
              {change.isPositive ? "↑" : "↓"} {change.value}
            </span>{" "}
            from last month
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
