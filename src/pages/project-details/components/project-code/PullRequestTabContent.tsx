import React from "react";
import PullRequestCard from "./PullRequestCard";
// import EmptyPullRequests from "./EmptyPullRequests";
import { PullRequestTabContentProps } from "@/constraints/types/project-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { BoxSkeleton } from "@trumio/trumio-design-system";

const PullRequestTabContent: React.FC<PullRequestTabContentProps> = ({
  loadMore,
  reset,
}) => {
  const renderPullRequest = (pr: any) => (
    <PullRequestCard key={pr.id} pullRequest={pr} />
  );

  const loader = (
    <div className="flex flex-col gap-2">
      {[...Array(2)].map((_, idx) => (
        <BoxSkeleton key={idx} className="h-24 w-full rounded-lg" />
      ))}
    </div>
  );

  return (
    <PaginatedList
      renderItem={renderPullRequest}
      loadMore={loadMore}
      pageSize={10}
      loader={loader}
      className="p-2"
      reset={reset} // You might want to control this with a state variable
    />
  );
};

export default PullRequestTabContent;
