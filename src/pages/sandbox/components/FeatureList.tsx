import React from "react";
import { FeatureListProps } from "@/constraints/types/sandbox";
import FeatureCard from "./FeatureCard";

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
        <FeatureCard
          key={feature.id}
          title={feature.title}
          description={feature.description}
          status={feature.status}
          onClick={() => onFeatureClick(feature.id)}
        />
      ))}
    </div>
  );
};

export default FeatureList;
