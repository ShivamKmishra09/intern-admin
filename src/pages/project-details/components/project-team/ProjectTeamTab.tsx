import React, { useEffect, useState } from "react";
import { Users, Mail } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { useProjectStore } from "@/stores/project-store";
import { useParams } from "react-router-dom";
import { BoxSkeleton } from "@trumio/trumio-design-system";

const ProjectTeamTab: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  const { projectId } = useParams<{ projectId: string }>();
  // const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const teamMembers = useProjectStore((state) => state.teamMembers);
  const fetchMembers = useProjectStore(
    (state) => state.fetchProjectTeamDetails
  );
  const loading = useProjectStore((store) => store.isTeamLoading);
  useEffect(() => {
    // Fetch project data
    if (projectId) {
      fetchMembers(projectId);
    }
    // if (!loading && projectId) console.log(project);
  }, [projectId]);

  const filteredTeam = teamMembers?.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="bg-white border-none shadow-none">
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
          <Badge variant="outline" className="mt-2 sm:mt-0">
            {project.team?.length || 0} members
          </Badge>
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
              <BoxSkeleton key={idx} className="h-[120px] rounded-lg w-full" />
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
                className="overflow-hidden border-gray-200 hover:shadow-md transition-all bg-white"
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <GenericAvatar
                            imageUri={member.avatarUrl}
                            name={member.name}
                            className="h-12 w-12 flex-shrink-0"
                            size="sm"
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{member.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium truncate text-base">
                        {member.name}
                      </h3>
                      <Badge variant="secondary" className="mt-1 mb-2">
                        {member.role}
                      </Badge>
                      <div className="flex flex-col gap-1 items-start">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center text-xs text-gray-600 gap-2 hover:text-primary-dark transition-colors cursor-pointer">
                                <Mail size={14} />
                                <span className="truncate">{member.email}</span>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Send email to {member.name}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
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
