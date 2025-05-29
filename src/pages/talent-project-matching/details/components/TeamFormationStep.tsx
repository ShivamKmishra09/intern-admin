import React, { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  Search,
  Users,
  Star,
  RefreshCw,
  Loader,
} from "react-feather";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import { fetchTeamFormationResults } from "@/services/tpm-service";
import { TeamFormationTeam } from "@/constraints/types/tpm-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { useParams } from "react-router-dom";
import { WorkflowStatus } from "@/constraints/enums/tpm-enums";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SortButton, {
  SortField,
  SortOrder,
} from "@/components/common/buttons/SortButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { Progress } from "@/components/ui/progress";
import {
  startTeamFormationProcess,
  fetchWorkflowDetails,
} from "@/actions/tpm-actions";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

interface TeamFormationStepProps {
  workflowStatus: WorkflowStatus;
  onTeamFormationStart?: () => void;
}

const TeamFormationStep: React.FC<TeamFormationStepProps> = ({
  workflowStatus,
  onTeamFormationStart,
}) => {
  const { workflowId } = useParams<{ workflowId: string }>();
  const [teams, setTeams] = useState<TeamFormationTeam[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [_error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("default");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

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

  const handleRefresh = async () => {
    if (!workflowId) return;

    setIsRefreshing(true);
    try {
      // Fetch both team formation results and workflow details
      await Promise.all([
        loadTeamFormationResults(),
        fetchWorkflowDetails(workflowId),
      ]);
      showToastMessage(ToastType.SUCCESS, "Status refreshed successfully");
    } catch (error) {
      console.error("Failed to refresh status:", error);
      showToastMessage(ToastType.ERROR, "Failed to refresh status");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (workflowStatus === WorkflowStatus.TEAM_FORMATION_COMPLETED) {
      loadTeamFormationResults();
    }
  }, [workflowStatus, workflowId]);

  const sortTeams = (teams: TeamFormationTeam[]) => {
    return [...teams].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "default":
          const aNum = parseInt(a.teamLabel.replace(/\D/g, ""));
          const bNum = parseInt(b.teamLabel.replace(/\D/g, ""));
          comparison = aNum - bNum;
          break;
        case "members":
          comparison = a.memberCount - b.memberCount;
          break;
        case "avg":
          comparison = a.statistics.avgScore - b.statistics.avgScore;
          break;
        case "min":
          comparison = a.statistics.minScore - b.statistics.minScore;
          break;
        case "max":
          comparison = a.statistics.maxScore - b.statistics.maxScore;
          break;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });
  };

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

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

  const sortedTeams = sortTeams(filteredTeams);

  const handleRetry = async () => {
    if (!workflowId) return;

    setIsRetrying(true);
    try {
      await startTeamFormationProcess(workflowId);
      onTeamFormationStart?.();
    } catch (error) {
      console.error("Failed to restart team formation:", error);
      showToastMessage(ToastType.ERROR, "Failed to restart team formation");
    } finally {
      setIsRetrying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <BoxSkeleton className="h-8 w-full mb-6" />
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex flex-row justify-between items-center shadow-card p-6"
          >
            <BoxSkeleton className="h-8 w-56" />
            <div className="flex gap-4">
              <BoxSkeleton className="h-6 w-10" />
              <BoxSkeleton className="h-6 w-10" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (workflowStatus === WorkflowStatus.TEAM_FORMATION_FAILED) {
    return (
      <div className="space-y-6">
        <Alert variant="destructive" className="bg-red-50 border-red-200">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-red-700">
            <div className="flex flex-col gap-2">
              <p className="font-medium">Team Formation Failed</p>
              <p className="text-sm text-red-600/80">
                There was an error while forming teams. Please try again.
              </p>
            </div>
          </AlertDescription>
        </Alert>
        <div className="flex justify-end">
          <PrimaryButton
            onClick={handleRetry}
            disabled={isRetrying}
            className="gap-2"
          >
            {isRetrying ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Retrying...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Retry Team Formation
              </>
            )}
          </PrimaryButton>
        </div>
      </div>
    );
  }

  if (workflowStatus === WorkflowStatus.TEAM_FORMATION_IN_PROGRESS) {
    return (
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <GenericSpinner className="size-4" />
            <h3 className="text-lg font-medium text-blue-700">Forming Teams</h3>
          </div>
          <p className="text-sm text-blue-600/80 mb-4">
            We're currently analyzing talent evaluations and forming optimal
            teams. This may take a few minutes.
          </p>
          <Progress value={undefined} className="h-2 bg-blue-100" />
        </div>
        <div className="flex justify-end">
          <SecondaryButton
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2"
          >
            {isRefreshing ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Refresh Status
              </>
            )}
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-row gap-4">
        <div className="relative flex-1">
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
        <SortButton
          currentField={sortField}
          currentOrder={sortOrder}
          onSort={handleSort}
          className="justify-end"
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
        <Accordion type="single" collapsible className="space-y-4">
          {sortedTeams.map((team) => (
            <AccordionItem
              key={team.teamLabel}
              value={team.teamLabel}
              className="border-none bg-white rounded-lg shadow-card px-4"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center justify-between w-full pr-4">
                  <div className="flex items-center gap-2">
                    <Users className="text-primary" size={18} />
                    <span className="text-lg font-semibold">
                      Team {team.teamLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="secondary"
                      className="text-xs bg-primary/10 text-primary"
                    >
                      {team.memberCount} members
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200"
                      >
                        <Star className="w-3 h-3 mr-1" />
                        {team.statistics.avgScore.toFixed(1)}
                        <span className="ml-1 text-yellow-600/70">avg</span>
                      </Badge>
                      <div className="flex items-center text-xs text-gray-400">
                        <Badge
                          variant="outline"
                          className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {team.statistics.minScore.toFixed(1)}
                        </Badge>
                        <span className="mx-1">→</span>
                        <Badge
                          variant="outline"
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          {team.statistics.maxScore.toFixed(1)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pb-4">
                  {team.members.map((member) => (
                    <div
                      key={member.talentId}
                      className="flex items-start justify-between p-3 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{member.name}</span>
                          {member.modifiedTeamLabel && (
                            <Badge
                              variant="secondary"
                              className="text-xs bg-blue-50 text-blue-700"
                            >
                              Moved from Team {member.originalTeamLabel}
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
                              className="text-xs bg-gray-50 text-gray-700 border-gray-200"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs shrink-0 ml-4 bg-primary/10 text-primary"
                      >
                        Score: {member.score.toFixed(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
};

export default TeamFormationStep;
