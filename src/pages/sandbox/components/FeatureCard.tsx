import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { FeatureCardProps } from "@/constraints/types/sandbox";

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  status,
  onClick,
}) => {
  const statusColors = {
    concept: "bg-purple-50 text-purple-700 border-purple-200",
    "in-progress": "bg-blue-50 text-primary-dark border-blue-200",
    experimental: "bg-amber-50 text-amber-700 border-amber-200",
    demo: "bg-green-50 text-green-700 border-green-200",
  };

  const statusLabels = {
    concept: "Concept",
    "in-progress": "In Progress",
    experimental: "Experimental",
    demo: "Demo Ready",
  };

  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer border-none bg-white"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-medium">{title}</CardTitle>
          <Badge variant="outline" className={statusColors[status]}>
            {statusLabels[status]}
          </Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <SecondaryButton>Explore Feature</SecondaryButton>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
