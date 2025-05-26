import React from "react";
import { FeatureListProps } from "@/constraints/types/sandbox";
import FeatureCard from "./FeatureCard";
import PermissionWrapper from "@/components/common/wrappers/PermissionWrapper";

const FeatureList: React.FC<FeatureListProps> = ({
  features,
  filter,
  onFeatureClick,
}) => {
  const filteredFeatures =
    filter && filter !== "all"
      ? features.filter((f) => f.status === filter)
      : features;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {filteredFeatures.map((feature) => (
        <PermissionWrapper allowedContexts={feature.contexts}>
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            status={feature.status}
            onClick={() => onFeatureClick(feature.id)}
          />
        </PermissionWrapper>
      ))}
    </div>
  );
};

export default FeatureList;
