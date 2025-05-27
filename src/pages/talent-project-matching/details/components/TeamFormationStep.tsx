import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Star } from "react-feather";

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

interface TeamFormationStepProps {
  teams: Team[];
  onAllocateProjects: () => void;
}

const TeamFormationStep: React.FC<TeamFormationStepProps> = ({
  teams,
  onAllocateProjects,
}) => {
  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Formed Teams</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {teams.map((team) => (
            <div
              key={team.id}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium">{team.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary"
                    >
                      {team.members.length} members
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-yellow-100 text-yellow-600"
                    >
                      <Star size={12} className="mr-1" />
                      {team.averageScore}% avg score
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {team.skills.map((skill, index) => (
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

              <div className="space-y-3">
                {team.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-gray-500">{member.email}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {member.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-600"
                    >
                      {member.finalScore}%
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-4">
            <PrimaryButton onClick={onAllocateProjects}>
              Allocate Projects
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TeamFormationStep;
