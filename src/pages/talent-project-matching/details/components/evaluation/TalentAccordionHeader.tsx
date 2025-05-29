import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Talent } from "@/constraints/types/tpm-types";
import { EVALUATION_STATUS_STYLES } from "@/static/content/tpm-content";
import { getTpmDownloadUrl } from "@/services/tpm-service";
import { FileText, Loader2 } from "lucide-react";
import TextButton from "@/components/common/buttons/TextButton";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

interface TalentAccordionHeaderProps {
  talent: Talent;
  isOpen?: boolean;
}

const TalentAccordionHeader: React.FC<TalentAccordionHeaderProps> = ({
  talent,
  isOpen = false,
}) => {
  const [isResumeLoading, setIsResumeLoading] = useState(false);
  const status = talent.metadata?.evaluation?.status;
  const style = status ? EVALUATION_STATUS_STYLES[status] : null;

  const viewTalentResume = async () => {
    try {
      setIsResumeLoading(true);
      const downloadUrl = await getTpmDownloadUrl(talent.resumeFileKey);
      window.open(downloadUrl, "_blank");
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to load resume");
    } finally {
      setIsResumeLoading(false);
    }
  };

  return (
    <div className="flex-1 text-left py-1">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-medium truncate">{talent.name}</p>
            {style && (
              <Badge
                variant={
                  style.variant as "default" | "secondary" | "destructive"
                }
                className={`${style.className} shrink-0`}
              >
                {style.label}
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400">ID:</span>
              <span className="text-sm text-gray-600 font-medium">
                {talent.identifier}
              </span>
            </div>
            {!isOpen && talent.result && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {talent.result.score !== undefined && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-400">Total:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {talent.result.score.toFixed(1)}
                    </span>
                  </div>
                )}
                {talent.result.assessmentScore !== undefined && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-400">Assessment:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {talent.result.assessmentScore.toFixed(1)}
                    </span>
                  </div>
                )}
                {talent.result.resumeScore !== undefined && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-400">Resume:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {talent.result.resumeScore.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <TextButton
          text="View Resume"
          onClick={viewTalentResume}
          disabled={isResumeLoading}
          icon={
            isResumeLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <FileText className="h-4 w-4" />
            )
          }
        />
      </div>
    </div>
  );
};

export default TalentAccordionHeader;
