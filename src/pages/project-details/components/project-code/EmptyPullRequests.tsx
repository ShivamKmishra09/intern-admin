import React from "react";
import { GitPullRequest } from "lucide-react";

const EmptyPullRequests: React.FC = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <GitPullRequest size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No pull requests found</p>
    <p className="text-sm mt-1">Pull requests will appear here once created</p>
  </div>
);

export default EmptyPullRequests;
