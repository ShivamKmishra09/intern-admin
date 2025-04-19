import React from "react";
import { Users, Mail, Github } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Project } from "@/constraints/types/project-types";

const ProjectTeam: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <Users size={18} />
          Team Members
        </CardTitle>
        <CardDescription>
          People working on the {project.name} project
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {project.team?.map((member) => (
            <Card
              key={member.id}
              className="overflow-hidden border-gray-200 hover:shadow-sm transition-all p-1"
            >
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <GenericAvatar
                    imageUri={member.avatarUrl}
                    name={member.name}
                    className="h-10 w-10 flex-shrink-0"
                    size="sm"
                  />
                  <div className="min-w-0">
                    <h3 className="font-medium truncate">{member.name}</h3>
                    <p className="text-sm text-gray-500 truncate">
                      {member.role}
                    </p>
                    <div className="flex items-center text-xs text-gray-400 gap-1">
                      <Mail size={12} />
                      <span className="truncate">{member.email}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectTeam;
