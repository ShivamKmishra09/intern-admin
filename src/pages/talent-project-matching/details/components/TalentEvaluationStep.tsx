import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "react-feather";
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
import { startTeamFormation } from "@/services/tpm-service";

interface TalentEvaluationStepProps {
  workflowId: string;
  selectedTalents: string[];
  workflowStatus: WorkflowStatus;
  onTeamFormationStart: () => void;
}

const POLLING_INTERVAL = 5000; // 5 seconds
const DEBOUNCE_DELAY = 300; // 300ms for search debounce

const TalentEvaluationStep: React.FC<TalentEvaluationStepProps> = ({
  workflowId,
  workflowStatus,
  onTeamFormationStart,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isStartingTeamFormation, setIsStartingTeamFormation] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | undefined>(
    undefined
  );
  const { talents, setTalents } = useTpmStore();

  const loadTalents = useCallback(async () => {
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
  }, [workflowId, setTalents]);

  const handleStartTeamFormation = async () => {
    if (!workflowId) return;

    setIsStartingTeamFormation(true);
    try {
      await startTeamFormation(workflowId);
      showToastMessage(
        ToastType.SUCCESS,
        "Team formation started successfully"
      );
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

  useEffect(() => {
    const hasInProgressEvaluations = talents.some(
      (talent) =>
        talent.metadata?.evaluation?.status ===
        TalentEvaluationStatus.IN_PROGRESS
    );

    if (!hasInProgressEvaluations) return;

    const pollInterval = setInterval(loadTalents, POLLING_INTERVAL);
    return () => clearInterval(pollInterval);
  }, [talents, loadTalents]);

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
        {Array.from({ length: 10 }).map((_, index) => (
          <BoxSkeleton key={index} className="h-40 w-full" />
        ))}
      </div>
    );
  }

  return (
    <Card className="shadow-sm border-0">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Talent Evaluation Results</CardTitle>
        {workflowStatus === WorkflowStatus.EVALUATION_COMPLETED &&
          allEvaluationsCompleted && (
            <PrimaryButton
              onClick={handleStartTeamFormation}
              disabled={isStartingTeamFormation}
            >
              {isStartingTeamFormation ? "Starting..." : "Form Teams"}
            </PrimaryButton>
          )}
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
