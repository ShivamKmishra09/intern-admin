import React from "react";
import PullRequestCard from "./PullRequestCard";
import { PullRequestTabContentProps } from "@/constraints/types/project-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import { GitPullRequest } from "lucide-react";

const EmptyPullRequest: React.FC<{}> = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <GitPullRequest size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No pull requests found</p>
    <p className="text-sm mt-1">Pull requests will appear here once raised</p>
  </div>
);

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
      emptyComponent={<EmptyPullRequest />}
      reset={reset}
    />
  );
};

export default PullRequestTabContent;
