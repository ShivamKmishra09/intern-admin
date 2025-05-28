import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "react-feather";
import { useTpmStore } from "@/stores/tpm-store";
import { fetchTalentsByWorkflowId } from "@/actions/tpm-actions";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import { Badge } from "@/components/ui/badge";
import { Talent } from "@/constraints/types/tpm-types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TalentEvaluationStatus } from "@/constraints/enums/tpm-enums";
import { EVALUATION_STATUS_STYLES } from "@/static/content/tpm-content";
import { debounce } from "lodash";
import TalentEvaluationContent from "./evaluation/TalentEvaluationContent";

interface TalentEvaluationStepProps {
  workflowId: string;
  selectedTalents: string[];
}

const POLLING_INTERVAL = 5000; // 5 seconds
const DEBOUNCE_DELAY = 300; // 300ms for search debounce

const TalentEvaluationStep: React.FC<TalentEvaluationStepProps> = ({
  workflowId,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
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

  const getStatusBadge = useCallback((talent: Talent) => {
    const status = talent.metadata?.evaluation?.status;
    if (!status) return null;

    const style = EVALUATION_STATUS_STYLES[status];
    if (!style) return null;

    return (
      <Badge
        variant={style.variant as "default" | "secondary" | "destructive"}
        className={style.className}
      >
        {style.label}
      </Badge>
    );
  }, []);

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
              <Accordion type="single" collapsible className="w-full">
                {filteredTalents.map((talent) => (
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
                        </div>
                      </div>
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
