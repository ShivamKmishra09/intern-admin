import React, { useEffect, useState } from "react";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Code, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import DevelopmentQualityCard from "./DevelopmentQualityCard";
import { getProjectDevelopmentQualityService } from "@/services/project-service";
import { ProjectDevelopmentQuality } from "@/constraints/types/project-details-types";
import EmptyDevelopmentQuality from "./EmptyDevelopmentQuality";
import DevelopmentQualityLoader from "./DevelopmentQualityLoader";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { Dropdown } from "@trumio/trumio-design-system";

interface DevelopmentQualityProps {
  projectId: string;
  userId: string;
}

const DevelopmentQuality: React.FC<DevelopmentQualityProps> = ({
  projectId,
  userId,
}) => {
  const [totalAssessments, setTotalAssessments] = useState(0);
  const [averageGrade, setAverageGrade] = useState("N/A");
  const [latestGrade, setLatestGrade] = useState("N/A");
  const [assessments, setAssessments] = useState<ProjectDevelopmentQuality[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [durationType, setDurationType] = useState<string>("WEEKLY");

  useEffect(() => {
    const fetchData = async () => {
      getProjectDevelopmentQualityData(projectId, userId, durationType);
    };
    fetchData();
  }, [projectId, userId, durationType]);

  const getProjectDevelopmentQualityData = async (
    projectId: string,
    userId: string,
    durationType: string
  ) => {
    try {
      setLoading(true);
      const data = await getProjectDevelopmentQualityService(
        projectId,
        userId,
        durationType
      );
      if (data && data.length > 0) {
        setAssessments(data);
        setTotalAssessments(data.length);

        // Calculate average grade
        const gradeValues: number[] = data.map((item) => {
          const grade = item.overallGrade;
          switch (grade) {
            case "A":
              return 4;
            case "B":
              return 3;
            case "C":
              return 2;
            case "D":
              return 1;
            case "F":
              return 0;
            default:
              return 0;
          }
        });
        const avgGradeValue =
          gradeValues.reduce((sum, grade) => sum + grade, 0) /
          gradeValues.length;
        const avgGrade =
          ["F", "D", "C", "B", "A"][Math.floor(avgGradeValue)] || "N/A";
        setAverageGrade(avgGrade);

        // Set latest grade (assuming data is sorted by date)
        setLatestGrade(data[0]?.overallGrade || "N/A");
      } else {
        setAssessments([]);
        setTotalAssessments(0);
        setAverageGrade("N/A");
        setLatestGrade("N/A");
      }
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        "Failed to load development quality data"
      );
      setAssessments([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AccordionItem
      value="development-quality"
      className="border-0 bg-white rounded-lg shadow-sm w-full"
    >
      <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2 mb-1">
              <Code className="text-blue-600" size={20} />
              <span className="text-lg text-grey-heading font-bold">
                Development Quality
              </span>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-gray-400 cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    This section shows your development quality assessments,
                    including code analysis, performance metrics, and overall
                    grades.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <div className="ml-2">
              <Dropdown
                options={[
                  { label: "Weekly", value: "WEEKLY" },
                  { label: "Daily", value: "DAILY" },
                ]}
                selected={
                  [
                    { label: "Weekly", value: "WEEKLY" },
                    { label: "Daily", value: "DAILY" },
                  ].find((opt) => opt.value === durationType) || null
                }
                onChange={(selected) => {
                  if (selected && !Array.isArray(selected)) {
                    setDurationType(selected.value);
                  }
                }}
                label="Duration Type"
                className="min-w-[100px]"
              />
            </div>
          </div>
          <span className="text-sm text-gray-500 flex gap-4 mt-1 font-normal">
            <span className="font-normal">
              Assessments: <span className="font-bold">{totalAssessments}</span>
            </span>
            <span className="font-normal">
              Avg Grade: <span className="font-bold">{averageGrade}</span>
            </span>
            <span className="font-normal">
              Latest: <span className="font-bold">{latestGrade}</span>
            </span>
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="p-2">
          {loading ? (
            <div className="flex flex-col gap-2">
              {[...Array(3)].map((_, idx) => (
                <DevelopmentQualityLoader key={idx} />
              ))}
            </div>
          ) : assessments.length > 0 ? (
            <div className="flex flex-col gap-2">
              {assessments.map((assessment) => (
                <DevelopmentQualityCard
                  key={assessment.id}
                  assessment={assessment}
                />
              ))}
            </div>
          ) : (
            <EmptyDevelopmentQuality />
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default DevelopmentQuality;
