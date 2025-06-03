import React from "react";
import PullRequestCard from "./PullRequestCard";
import { PullRequestTabContentProps } from "@/constraints/types/project-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import EmptyPullRequests from "./EmptyPullRequests";

const PullRequestTabContent: React.FC<PullRequestTabContentProps> = ({
  loadMore,
  reset,
  loader,
}) => {
  const renderPullRequest = (pr: any) => (
    <PullRequestCard key={pr.id} pullRequest={pr} />
  );

  return (
    <PaginatedList
      renderItem={renderPullRequest}
      loadMore={loadMore}
      pageSize={5}
      loader={loader}
      className="p-2"
      emptyComponent={<EmptyPullRequests />}
      reset={reset}
    />
  );
};

export default PullRequestTabContent;
