import React from "react";
import PullRequestCard from "./PullRequestCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import EmptyPullRequests from "./EmptyPullRequests";
import { PullRequestTabContentProps } from "@/constraints/types/project-details-types";

const PullRequestTabContent: React.FC<PullRequestTabContentProps> = ({
  pullRequests,
  emptyIcon,
  emptyMessage,
  searchTerm,
  filterAuthor,
  clearFilters,
}) => {
  return (
    <ScrollArea className="max-h-[600px]">
      <div className="space-y-4 pr-4">
        {pullRequests.length > 0 ? (
          pullRequests.map((pr) => (
            <PullRequestCard key={pr.id} pullRequest={pr} />
          ))
        ) : (
          <EmptyPullRequests
            icon={emptyIcon}
            message={emptyMessage}
            hasFilters={!!(searchTerm || filterAuthor)}
            clearFilters={clearFilters}
          />
        )}
      </div>
    </ScrollArea>
  );
};

export default PullRequestTabContent;
