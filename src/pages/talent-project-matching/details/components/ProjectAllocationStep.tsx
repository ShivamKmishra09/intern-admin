import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "react-feather";

interface Team {
  id: number;
  name: string;
  members: {
    id: number;
    name: string;
    email: string;
    skills: string[];
    finalScore: number;
  }[];
  averageScore: number;
  skills: string[];
}

interface Project {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
  selected: boolean;
  assignedTeam?: string;
}

interface ProjectAllocationStepProps {
  teams: Team[];
  projects: Project[];
  onComplete: () => void;
}

const ProjectAllocationStep: React.FC<ProjectAllocationStepProps> = ({
  teams,
  projects,
  onComplete,
}) => {
  const [selectedProjects, setSelectedProjects] = useState<Project[]>(projects);
  const [teamAssignments, setTeamAssignments] = useState<{
    [key: string]: string;
  }>({});

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, selected: !project.selected }
          : project
      )
    );
  };

  const handleTeamAssign = (projectId: string, teamName: string) => {
    setTeamAssignments((prev) => ({
      ...prev,
      [projectId]: teamName,
    }));
  };

  const allProjectsAssigned = selectedProjects.every(
    (project) => project.selected && teamAssignments[project.id]
  );

  const getTeamSkillMatch = (project: Project, team: Team) => {
    const matchingSkills = project.requiredSkills.filter((skill) =>
      team.skills.includes(skill)
    );
    return (matchingSkills.length / project.requiredSkills.length) * 100;
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Project Allocation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {selectedProjects.map((project) => (
            <div
              key={project.id}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start gap-4">
                <Checkbox
                  checked={project.selected}
                  onCheckedChange={() => handleProjectSelect(project.id)}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-medium">{project.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.requiredSkills.map((skill, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="bg-gray-100 text-gray-600"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Select
                      value={teamAssignments[project.id]}
                      onValueChange={(value) =>
                        handleTeamAssign(project.id, value)
                      }
                      disabled={!project.selected}
                    >
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Select team" />
                      </SelectTrigger>
                      <SelectContent>
                        {teams.map((team) => {
                          const skillMatch = getTeamSkillMatch(project, team);
                          return (
                            <SelectItem
                              key={team.id}
                              value={team.name}
                              className="flex items-center justify-between"
                            >
                              <div className="flex items-center justify-between w-full">
                                <span>{team.name}</span>
                                <Badge
                                  variant="secondary"
                                  className={`${
                                    skillMatch >= 80
                                      ? "bg-green-100 text-green-600"
                                      : skillMatch >= 50
                                        ? "bg-yellow-100 text-yellow-600"
                                        : "bg-red-100 text-red-600"
                                  }`}
                                >
                                  {Math.round(skillMatch)}% match
                                </Badge>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {!allProjectsAssigned && (
            <Alert variant="destructive">
              <AlertTriangle className="text-yellow-600" size={16} />
              <AlertTitle>Incomplete Allocation</AlertTitle>
              <AlertDescription>
                Please select and assign teams to all projects before
                proceeding.
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-end pt-4">
            <PrimaryButton onClick={onComplete} disabled={!allProjectsAssigned}>
              Complete Allocation
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectAllocationStep;
