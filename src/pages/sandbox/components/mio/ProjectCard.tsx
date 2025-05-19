import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Sparkles, ThumbsUp, ThumbsDown } from "lucide-react";
import { ProjectCardProps, Project } from "@/constraints/types/mio";

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onProjectAction,
}) => {
  const getComplexityBadge = (complexity: Project["complexity"]) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
    };
    return (
      <Badge className={colors[complexity]}>
        {complexity.charAt(0).toUpperCase() + complexity.slice(1)} Complexity
      </Badge>
    );
  };

  return (
    <div className="bg-white rounded-lg p-6 space-y-4 border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary mb-1">
            <Sparkles size={16} />
            <span className="font-medium">Project Suggestion</span>
          </div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
        </div>
        {getComplexityBadge(project.complexity)}
      </div>

      <p className="text-gray-600">{project.description}</p>

      <Separator />

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-medium mb-2">Project Details</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Duration</span>
              <span className="font-medium">{project.duration}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Team Size</span>
              <span className="font-medium">{project.teamSize} members</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Effort</span>
              <span className="font-medium">
                {project.estimatedHours} hours
              </span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-2">Required Skills</h4>
          <div className="flex flex-wrap gap-1">
            {project.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-sm font-medium mb-2">Suggested Team</h4>
        <div className="flex flex-wrap gap-2">
          {project.suggestedTeam.map((member) => (
            <Badge key={member} variant="outline" className="bg-gray-50">
              {member}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                onClick={() => onProjectAction(project, "reject")}
                className="flex items-center gap-2"
              >
                <ThumbsDown size={16} /> Not Suitable
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Generate a different project suggestion</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                onClick={() => onProjectAction(project, "approve")}
                className="flex items-center gap-2"
              >
                <ThumbsUp size={16} /> Perfect Match
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Select this project for the team</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default ProjectCard;
