import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Search } from "react-feather";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { useTpmStore } from "@/stores/tpm-store";
import {
  fetchTalentsByWorkflowId,
  startTalentEvaluation,
} from "@/actions/tpm-actions";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { BoxSkeleton } from "@trumio/trumio-design-system";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import { Loader2 } from "lucide-react";
import TextButton from "@/components/common/buttons/TextButton";
import { getTpmDownloadUrl } from "@/services/tpm-service";
import { Talent } from "@/constraints/types/tpm-types";

interface TalentSelectionStepProps {
  workflowId: string;
  onEvaluate: (selectedTalents: string[]) => void;
}

const TalentSelectionStep: React.FC<TalentSelectionStepProps> = ({
  workflowId,
  onEvaluate,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTalents, setSelectedTalents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isStartingEvaluation, setIsStartingEvaluation] = useState(false);
  const { talents, setTalents } = useTpmStore();
  const [isResumeLoading, setIsResumeLoading] = useState<string | null>(null);

  const loadTalents = async () => {
    if (!workflowId) {
      showToastMessage(ToastType.ERROR, "Workflow ID is required");
      return;
    }

    setIsLoading(true);
    try {
      const data = await fetchTalentsByWorkflowId(workflowId);
      setTalents(data);
      // Select all talents by default
      setSelectedTalents(data.map((talent) => talent.id));
    } catch (error) {
      console.error("Failed to load talents:", error);
      showToastMessage(ToastType.ERROR, "Failed to load talents");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTalents();
  }, [workflowId, setTalents]);

  const handleStartEvaluation = async () => {
    if (selectedTalents.length === 0) return;

    setIsStartingEvaluation(true);
    try {
      await startTalentEvaluation(workflowId, selectedTalents);
      onEvaluate(selectedTalents);
    } catch (error) {
      console.error("Failed to start evaluation:", error);
    } finally {
      setIsStartingEvaluation(false);
    }
  };

  const filteredTalents = talents.filter(
    (talent) =>
      talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.identifier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTalentSelect = (talentId: string) => {
    setSelectedTalents((prev) =>
      prev.includes(talentId)
        ? prev.filter((id) => id !== talentId)
        : [...prev, talentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTalents.length === filteredTalents.length) {
      setSelectedTalents([]);
    } else {
      setSelectedTalents(filteredTalents.map((talent) => talent.id));
    }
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

  const viewTalentResume = async (talent: Talent) => {
    try {
      setIsResumeLoading(talent.id);
      const downloadUrl = await getTpmDownloadUrl(talent.resumeFileKey);
      window.open(downloadUrl, "_blank");
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to load resume");
    } finally {
      setIsResumeLoading(null);
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Select Talents for Evaluation</CardTitle>
        <p className="text-sm text-gray-500">
          {selectedTalents.length} talents selected
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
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
            <SecondaryButton onClick={handleSelectAll} disabled>
              {selectedTalents.length === filteredTalents.length
                ? "Deselect All"
                : "Select All"}
            </SecondaryButton>
            <PrimaryButton
              onClick={handleStartEvaluation}
              disabled={selectedTalents.length === 0 || isStartingEvaluation}
            >
              {isStartingEvaluation ? "Starting..." : "Start Evaluation"}
            </PrimaryButton>
          </div>

          <div className="space-y-2">
            {filteredTalents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No talents found
              </div>
            ) : (
              filteredTalents.map((talent) => (
                <div
                  key={talent.id}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex flex-wrap justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={selectedTalents.includes(talent.id)}
                      onCheckedChange={() => handleTalentSelect(talent.id)}
                      className="text-white size-5"
                      disabled
                    />
                    <div>
                      <p className="font-medium">{talent.name}</p>
                      <p className="text-sm text-gray-500">
                        {talent.identifier}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TextButton
                      text="View Resume"
                      onClick={() => viewTalentResume(talent)}
                      disabled={isResumeLoading === talent.id}
                      icon={
                        isResumeLoading === talent.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <FileText className="h-4 w-4" />
                        )
                      }
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentSelectionStep;
