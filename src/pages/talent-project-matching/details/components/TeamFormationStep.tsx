import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Search } from "react-feather";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BoxSkeleton, ParagraphSkeleton } from "@trumio/trumio-design-system";
import { fetchTeamFormationResults } from "@/services/tpm-service";
import { TeamFormationTeam } from "@/constraints/types/tpm-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { useParams } from "react-router-dom";
import { WorkflowStatus } from "@/constraints/enums/tpm-enums";
import { Input } from "@/components/ui/input";

interface TeamFormationStepProps {
  workflowStatus: WorkflowStatus;
}

const TeamFormationStep: React.FC<TeamFormationStepProps> = ({
  workflowStatus,
}) => {
  const { workflowId } = useParams<{ workflowId: string }>();
  const [teams, setTeams] = useState<TeamFormationTeam[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const loadTeamFormationResults = async () => {
    if (!workflowId) {
      setError("Workflow ID not found");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchTeamFormationResults(workflowId);
      if (response?.data) {
        setTeams(response.data);
      } else {
        setError("No team formation data available");
      }
    } catch (err) {
      setError("Failed to load team formation results");
      showToastMessage(
        ToastType.ERROR,
        "Failed to load team formation results"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (workflowStatus === WorkflowStatus.TEAM_FORMATION_COMPLETED) {
      loadTeamFormationResults();
    }
  }, [workflowStatus, workflowId]);

  const filteredTeams = teams.filter((team) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      team.teamLabel.toLowerCase().includes(searchLower) ||
      team.members.some(
        (member) =>
          member.name.toLowerCase().includes(searchLower) ||
          member.identifier.toLowerCase().includes(searchLower) ||
          (member.skills || []).some((skill) =>
            skill.toLowerCase().includes(searchLower)
          )
      )
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <BoxSkeleton className="h-8 w-full mb-6" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="shadow-card p-6">
            <BoxSkeleton className="h-8 w-full mb-6" />
            <ParagraphSkeleton className="w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (teams.length === 0) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>No teams have been formed yet.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={16}
        />
        <Input
          placeholder="Search teams, members, or skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredTeams.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No teams match your search criteria.
          </AlertDescription>
        </Alert>
      ) : (
        filteredTeams.map((team) => (
          <Card
            key={team.teamLabel}
            className="overflow-hidden border-none shadow-card"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">
                  Team {team.teamLabel}
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {team.memberCount} members
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-xs">
                  Avg Score: {team.statistics.avgScore.toFixed(1)}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Min: {team.statistics.minScore.toFixed(1)}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Max: {team.statistics.maxScore.toFixed(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px] pr-4">
                <div className="space-y-3">
                  {team.members.map((member) => (
                    <div
                      key={member.talentId}
                      className="flex items-start justify-between p-3 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{member.name}</span>
                          {member.modifiedTeamLabel && (
                            <Badge variant="secondary" className="text-xs">
                              Moved from {member.originalTeamLabel}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {member.identifier}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {(member.skills || []).map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs shrink-0 ml-4"
                      >
                        Score: {member.score.toFixed(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};

export default TeamFormationStep;
