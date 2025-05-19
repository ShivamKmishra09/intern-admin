import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import TextButton from "@/components/common/buttons/TextButton";
import { ArrowLeft } from "lucide-react";
import { FeatureDetailProps } from "@/constraints/types/sandbox";

const FeatureDetail: React.FC<FeatureDetailProps> = ({ feature, onBack }) => {
  if (!feature) return null;

  return (
    <div className="space-y-4">
      <TextButton
        text="Back to all features"
        icon={<ArrowLeft size={16} className="text-primary" />}
        onClick={onBack}
        className="mb-2"
      />
      <Card className="border-none bg-white">
        <CardHeader>
          <CardTitle>{feature.title}</CardTitle>
          <CardDescription>{feature.description}</CardDescription>
        </CardHeader>
        <CardContent>{React.createElement(feature.component)}</CardContent>
      </Card>
    </div>
  );
};

export default FeatureDetail;
