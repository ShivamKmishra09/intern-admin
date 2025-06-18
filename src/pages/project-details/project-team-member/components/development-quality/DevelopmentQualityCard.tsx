import React from "react";
import { ProjectDevelopmentQuality } from "@/constraints/types/project-details-types";
import { Badge } from "@/components/ui/badge";
import {
  formatEpochToHumanReadable,
  epochFromDateString,
} from "@/utils/date-utils";
import { Code, Calendar } from "lucide-react";
import { StatusBadge } from "@trumio/trumio-design-system";
import MarkdownCard from "@/components/common/cards/MarkdownCard";

interface DevelopmentQualityCardProps {
  assessment: ProjectDevelopmentQuality;
}

const DevelopmentQualityCard: React.FC<DevelopmentQualityCardProps> = ({
  assessment,
}) => {
  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
        return "bg-green-100 text-green-800";
      case "B":
        return "bg-blue-100 text-blue-800";
      case "C":
        return "bg-yellow-100 text-yellow-500";
      case "D":
        return "bg-orange-100 text-orange-500";
      case "F":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDate = (date: string) => {
    return formatEpochToHumanReadable(epochFromDateString(date));
  };

  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between p-3 bg-gray-50 rounded-lg gap-3 border border-gray-300">
      <div className="flex-1">
        <div className="flex flex-row justify-between">
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-6 h-6 text-blue-500" />
            <div className="flex items-center gap-1 bg-gray-200 rounded-lg p-1">
              <Calendar className="w-3 h-3" />
              <span>
                {getDate(assessment.weekStartDate)} -{" "}
                {getDate(assessment.weekEndDate)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-blue-500">
                @{assessment.githubUsername}
              </span>
            </div>
            {assessment.analysisFlags &&
              assessment.analysisFlags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {assessment.analysisFlags.map((flag, index) => (
                    <StatusBadge
                      key={index}
                      label={flag.replace(/_/g, " ")}
                      type="invitation-sent"
                      className="text-yellow-500 bg-yellow-100"
                    />
                  ))}
                </div>
              )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge
              className={`${getGradeColor(assessment.overallGrade)} font-bold text-sm`}
            >
              Grade {assessment.overallGrade}
            </Badge>
            <span className="text-xs text-gray-500">
              Assessed: {getDate(assessment.createdAt)}
            </span>
          </div>
        </div>

        {assessment.summaryText && (
          <MarkdownCard
            markdown={assessment.summaryText}
            className="p-4 rounded-md markdown-body bg-white border border-gray-100"
            seeMore={true}
            previewLines={5}
          />
        )}
      </div>
    </div>
  );
};

export default DevelopmentQualityCard;
