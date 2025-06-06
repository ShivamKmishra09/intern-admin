import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Users, Mail } from "lucide-react";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import { useProjectStore } from "@/stores/project-store";
import { useNavigate, useParams } from "react-router-dom";
import TeamCardLoader from "./ProjectTeamLoader";
import { useEffect } from "react";
import { StatusBadge } from "@trumio/trumio-design-system";
import { ChevronRight } from "react-feather";
import routes from "@/routes";

const ProjectTeamTab: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  const { projectId } = useParams<{ projectId: string }>();
  const [searchTerm, setSearchTerm] = useState("");
  const teamMembers = useProjectStore((state) => state.teamMembers);
  const fetchMembers = useProjectStore(
    (state) => state.fetchProjectTeamDetails
  );
  const loading = useProjectStore((store) => store.isTeamLoading);

  const navigate = useNavigate();

  useEffect(() => {
    if (projectId) {
      fetchMembers(projectId);
    }
  }, [projectId]);

  // Use firstName + lastName for search and display
  const filteredTeam = teamMembers?.filter(
    (member) =>
      `${member.firstName} ${member.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      member.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const viewTeamMember = (memberUserId: string) => {
    if (!projectId)
      throw new Error("Project ID is required to view team member");
    navigate(routes.projectTeamMember.generate(projectId, memberUserId));
  };

  return (
    <Card className="bg-white border-none">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users size={18} />
              Team Members
            </CardTitle>
            <CardDescription>
              People working on the {project.name} project
            </CardDescription>
          </div>
          <StatusBadge
            label={`${teamMembers?.length || 0} members`}
            type="deactivated"
          />
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="Search team members..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, idx) => (
              <TeamCardLoader key={idx} />
            ))}
          </div>
        ) : filteredTeam?.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No team members found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTeam?.map((member) => (
              <Card
                key={member.id}
                className="overflow-hidden border-gray-200 hover:shadow-md transition-all bg-white cursor-pointer"
                onClick={() => viewTeamMember(member.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <GenericAvatar
                            imageUri={member.avatarUrl || ""}
                            name={`${member.firstName} ${member.lastName}`}
                            className="h-12 w-12 flex-shrink-0"
                            size="sm"
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            {member.firstName} {member.lastName}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <div className="min-w-0 flex-1">
                      {member.firstName && member.lastName ? (
                        <h3 className="font-medium truncate text-base mb-1">
                          {member.firstName} {member.lastName}
                        </h3>
                      ) : (
                        <h3 className="font-medium truncate text-base mb-1">
                          {member.email}
                        </h3>
                      )}
                      {member.role && (
                        <div className="mb-2">
                          <span className="text-xs text-gray-500 mr-2">
                            Role:
                          </span>
                          <StatusBadge
                            label={member.role}
                            type="invitation-sent"
                          />
                        </div>
                      )}
                      {member.email && (
                        <div className="flex flex-col gap-1 items-start mt-2">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex items-center text-xs text-gray-600 gap-2 hover:text-primary-dark transition-colors cursor-pointer">
                                  <Mail size={14} />
                                  <span className="truncate">
                                    {member.email}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>
                                  Send email to {member.firstName}{" "}
                                  {member.lastName}
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-end p-2">
                      <span className="bg-primary-light text-primary rounded-full p-3">
                        <ChevronRight size={16} />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectTeamTab;
