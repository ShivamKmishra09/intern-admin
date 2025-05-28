import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, AlertTriangle, Hash, RefreshCw } from "react-feather";
import { useTpmStore } from "@/stores/tpm-store";
import {
  fetchTalentsByWorkflowId,
  startTalentEvaluation,
} from "@/actions/tpm-actions";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Talent } from "@/constraints/types/tpm-types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";

interface TalentEvaluationStepProps {
  workflowId: string;
  selectedTalents: string[];
}

const POLLING_INTERVAL = 5000; // 5 seconds

const TalentEvaluationStep: React.FC<TalentEvaluationStepProps> = ({
  workflowId,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [retryingTalents, setRetryingTalents] = useState<Set<string>>(
    new Set()
  );
  const { talents, setTalents } = useTpmStore();

  const loadTalents = async () => {
    if (!workflowId) {
      showToastMessage(ToastType.ERROR, "Workflow ID is required");
      return;
    }

    try {
      const data = await fetchTalentsByWorkflowId(workflowId);
      setTalents(data);
    } catch (error) {
      console.error("Failed to load talents:", error);
      showToastMessage(ToastType.ERROR, "Failed to load talents");
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadTalents();
  }, [workflowId, setTalents]);

  // Set up polling
  useEffect(() => {
    const hasInProgressEvaluations = talents.some(
      (talent) => talent.metadata?.evaluation?.status === "IN_PROGRESS"
    );

    if (!hasInProgressEvaluations) return;

    const pollInterval = setInterval(loadTalents, POLLING_INTERVAL);

    return () => clearInterval(pollInterval);
  }, [talents, workflowId, setTalents]);

  const handleRetry = async (talentId: string) => {
    setRetryingTalents((prev) => new Set([...prev, talentId]));
    try {
      await startTalentEvaluation(workflowId, [talentId]);
      showToastMessage(ToastType.SUCCESS, "Evaluation restarted successfully");
      // Immediately fetch updated data
      await loadTalents();
    } catch (error) {
      console.error("Failed to restart evaluation:", error);
      showToastMessage(ToastType.ERROR, "Failed to restart evaluation");
    } finally {
      setRetryingTalents((prev) => {
        const next = new Set(prev);
        next.delete(talentId);
        return next;
      });
    }
  };

  const filteredTalents = talents.filter(
    (talent) =>
      talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.identifier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (talent: Talent) => {
    const status = talent.metadata?.evaluation?.status;
    if (!status) return null;

    switch (status) {
      case "IN_PROGRESS":
        return (
          <Badge variant="secondary" className="mt-2">
            In Progress
          </Badge>
        );
      case "COMPLETED":
        return (
          <Badge
            variant="secondary"
            className="mt-2 bg-green-500 hover:bg-green-600"
          >
            Completed
          </Badge>
        );
      case "FAILED":
        return (
          <Badge variant="destructive" className="mt-2">
            Failed
          </Badge>
        );
      default:
        return null;
    }
  };

  const getStatusAlert = (talent: Talent) => {
    const error = talent.metadata?.evaluation?.error;
    if (!error) return null;

    return (
      <Alert variant="destructive" className="mt-2">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  };

  const renderTokenInfo = (talent: Talent) => {
    const evaluation = talent.metadata?.evaluation;
    if (!evaluation) return null;

    const { prompt_tokens, completion_tokens, total_tokens, cost } = evaluation;
    if (!prompt_tokens && !completion_tokens && !total_tokens && !cost)
      return null;

    return (
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Hash className="text-gray-500" size={16} />
          <span className="font-medium text-sm">Token Usage</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {prompt_tokens && (
            <div className="flex justify-between">
              <span className="text-gray-600">Prompt Tokens:</span>
              <span className="font-medium">{prompt_tokens}</span>
            </div>
          )}
          {completion_tokens && (
            <div className="flex justify-between">
              <span className="text-gray-600">Completion Tokens:</span>
              <span className="font-medium">{completion_tokens}</span>
            </div>
          )}
          {total_tokens && (
            <div className="flex justify-between">
              <span className="text-gray-600">Total Tokens:</span>
              <span className="font-medium">{total_tokens}</span>
            </div>
          )}
          {cost && (
            <div className="flex justify-between">
              <span className="text-gray-600">Cost:</span>
              <span className="font-medium">${cost.toFixed(4)}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAssessmentResults = (talent: Talent) => {
    if (!talent.result?.assessmentResult) return null;

    const { name, sections } = talent.result.assessmentResult;
    return (
      <div className="mt-2 space-y-2">
        <p className="font-medium text-sm">{name}</p>
        <div className="space-y-1">
          {sections.map((section, index) => (
            <div
              key={index}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-600">{section.name}</span>
              <span className="font-medium">{section.score}%</span>
            </div>
          ))}
        </div>
        {renderTokenInfo(talent)}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-y-4">
        {Array.from({ length: 10 }).map((_, index) => (
          <BoxSkeleton key={index} className="h-40 w-full" />
        ))}
      </div>
    );
  }

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Talent Evaluation Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <Input
              placeholder="Search talents by name or identifier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="space-y-2">
            {filteredTalents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No talents found
              </div>
            ) : (
              <Accordion type="single" collapsible className="w-full">
                {filteredTalents.map((talent) => {
                  const status = talent.metadata?.evaluation?.status;
                  const isFailed = status === "FAILED";
                  const isRetrying = retryingTalents.has(talent.id);

                  return (
                    <AccordionItem
                      key={talent.id}
                      value={talent.id}
                      className="border-b border-gray-200"
                    >
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex-1 text-left">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium">{talent.name}</p>
                                {getStatusBadge(talent)}
                              </div>
                              <p className="text-sm text-gray-500">
                                {talent.identifier}
                              </p>
                            </div>
                            {isFailed && (
                              <SecondaryButton
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRetry(talent.id);
                                }}
                                disabled={isRetrying}
                                className="ml-2"
                              >
                                {isRetrying ? (
                                  <RefreshCw
                                    className="animate-spin"
                                    size={16}
                                  />
                                ) : (
                                  <RefreshCw size={16} />
                                )}
                                <span className="ml-2">Retry</span>
                              </SecondaryButton>
                            )}
                          </div>
                          {getStatusAlert(talent)}
                          {status === "IN_PROGRESS" && (
                            <Progress value={100} className="mt-2" />
                          )}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        {renderAssessmentResults(talent)}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentEvaluationStep;
