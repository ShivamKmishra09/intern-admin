import React from "react";
import TextButton from "@/components/common/buttons/TextButton";
import { EmptyPullRequestsProps } from "@/constraints/types/project-details-types";

const EmptyPullRequests: React.FC<EmptyPullRequestsProps> = ({
  icon,
  message,
  hasFilters,
  clearFilters,
}) => {
  return (
    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
      {icon}
      <p>{message}</p>
      {hasFilters && (
        <TextButton
          text="Clear filters"
          onClick={clearFilters}
          className="mt-2 mx-auto"
        />
      )}
    </div>
  );
};

export default EmptyPullRequests;
