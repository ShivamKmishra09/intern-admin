import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, RefreshCw, Loader, LogIn } from "react-feather";
import { useTpmStore } from "@/stores/tpm-store";
import { fetchTalentsByWorkflowId } from "@/actions/tpm-actions";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  TalentEvaluationStatus,
  WorkflowStatus,
} from "@/constraints/enums/tpm-enums";
import { debounce } from "lodash";
import TalentEvaluationContent from "./evaluation/TalentEvaluationContent";
import TalentAccordionHeader from "./evaluation/TalentAccordionHeader";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import classNames from "classnames";
import {
  startTeamFormationProcess,
  fetchWorkflowDetails,
} from "@/actions/tpm-actions";
import { ArrowRight, Loader2 } from "lucide-react";
import TextButton from "@/components/common/buttons/TextButton";

interface TalentEvaluationStepProps {
  workflowId: string;
  selectedTalents: string[];
  workflowStatus: WorkflowStatus;
  onTeamFormationStart: () => void;
}

const DEBOUNCE_DELAY = 300; // 300ms for search debounce

const TalentEvaluationStep: React.FC<TalentEvaluationStepProps> = ({
  workflowId,
  workflowStatus,
  onTeamFormationStart,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isStartingTeamFormation, setIsStartingTeamFormation] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | undefined>(
    undefined
  );
  const { talents, setTalents } = useTpmStore();
  const [isExportLoading, setIsExportLoading] = useState(false);

  const loadTalents = useCallback(async () => {
    if (!workflowId) {
      showToastMessage(ToastType.ERROR, "Workflow ID is required");
      return;
    }

    setIsLoading(true);
    try {
      const data = await fetchTalentsByWorkflowId(workflowId);
      setTalents(data);
    } catch (error) {
      console.error("Failed to load talents:", error);
      showToastMessage(ToastType.ERROR, "Failed to load talents");
    } finally {
      setIsLoading(false);
    }
  }, [workflowId, setTalents]);

  const handleRefresh = async () => {
    if (!workflowId) return;

    setIsRefreshing(true);
    try {
      await Promise.all([loadTalents(), fetchWorkflowDetails(workflowId)]);
      showToastMessage(ToastType.SUCCESS, "Status refreshed successfully");
    } catch (error) {
      console.error("Failed to refresh status:", error);
      showToastMessage(ToastType.ERROR, "Failed to refresh status");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleStartTeamFormation = async () => {
    if (!workflowId) return;

    setIsStartingTeamFormation(true);
    try {
      await startTeamFormationProcess(workflowId);
      onTeamFormationStart();
    } catch (error) {
      console.error("Failed to start team formation:", error);
      showToastMessage(ToastType.ERROR, "Failed to start team formation");
    } finally {
      setIsStartingTeamFormation(false);
    }
  };

  // Debounced search handler
  const debouncedSearch = useMemo(
    () => debounce((value: string) => setSearchQuery(value), DEBOUNCE_DELAY),
    []
  );

  useEffect(() => {
    loadTalents();
  }, [loadTalents]);

  const filteredTalents = useMemo(
    () =>
      talents.filter(
        (talent) =>
          talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          talent.identifier.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [talents, searchQuery]
  );

  const allEvaluationsCompleted = useMemo(() => {
    return talents.every(
      (talent) =>
        talent.metadata?.evaluation?.status === TalentEvaluationStatus.COMPLETED
    );
  }, [talents]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-y-4">
        <div className="flex justify-between">
          <BoxSkeleton className="h-8 w-40" />
          <BoxSkeleton className="h-8 w-40" />
        </div>
        <BoxSkeleton className="h-8 w-full" />
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="flex flex-col shadow-card p-6 gap-y-2">
            <div className="flex justify-between">
              <BoxSkeleton className="h-4 w-60" />
              <BoxSkeleton className="h-4 w-60" />
            </div>
            <BoxSkeleton className="h-4 w-3/5" />
          </div>
        ))}
      </div>
    );
  }

  const exportResults = async () => {
    setIsExportLoading(true);
    try {
      // TODO
    } catch (error) {
      console.error("Failed to export results:", error);
      showToastMessage(ToastType.ERROR, "Failed to export results");
    } finally {
      setIsExportLoading(false);
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle>Talent Evaluation Results</CardTitle>
          <div
            onClick={() => !isRefreshing && handleRefresh()}
            className={classNames(
              "gap-2 text-primary p-2 rounded-md transition-colors cursor-pointer hover:bg-primary-light",
              {
                "bg-primary-light/50 text-primary/50": isRefreshing,
              }
            )}
          >
            {isRefreshing ? (
              <Loader size={16} className="animate-spin" />
            ) : (
              <RefreshCw size={16} />
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {workflowStatus === WorkflowStatus.EVALUATION_COMPLETED &&
            allEvaluationsCompleted && (
              <div className="flex items-center gap-2">
                <TextButton
                  text="Export Results"
                  onClick={exportResults}
                  disabled={isExportLoading}
                  iconPosition="right"
                  icon={
                    isExportLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <LogIn className="h-4 w-4" />
                    )
                  }
                />
                <PrimaryButton
                  onClick={handleStartTeamFormation}
                  disabled={isStartingTeamFormation}
                  className="gap-2"
                >
                  {isStartingTeamFormation ? (
                    <>Starting...</>
                  ) : (
                    <>
                      Form Teams
                      <ArrowRight size={16} />
                    </>
                  )}
                </PrimaryButton>
              </div>
            )}
        </div>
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
              onChange={(e) => debouncedSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="space-y-2">
            {filteredTalents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No talents found
              </div>
            ) : (
              <Accordion
                type="single"
                collapsible
                className="w-full"
                value={openAccordion}
                onValueChange={setOpenAccordion}
              >
                {filteredTalents.map((talent) => (
                  <AccordionItem
                    key={talent.id}
                    value={talent.id}
                    className="border-b border-gray-200"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <TalentAccordionHeader
                        talent={talent}
                        isOpen={openAccordion === talent.id}
                      />
                    </AccordionTrigger>
                    <AccordionContent>
                      <TalentEvaluationContent talent={talent} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentEvaluationStep;
