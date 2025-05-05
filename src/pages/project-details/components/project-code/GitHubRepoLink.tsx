import React from "react";
import { ExternalLink } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { GitHubRepoLinkProps } from "@/constraints/types/project-details-types";

const GitHubRepoLink: React.FC<GitHubRepoLinkProps> = ({ githubRepo }) => {
  if (!githubRepo) return null;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <SecondaryButton className="h-9 px-3">
            <a
              href={`https://github.com/${githubRepo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <span className="hidden sm:inline">View Repository</span>
              <span className="sm:hidden">Repo</span>
              <ExternalLink size={14} />
            </a>
          </SecondaryButton>
        </TooltipTrigger>
        <TooltipContent>Open GitHub repository</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default GitHubRepoLink;
