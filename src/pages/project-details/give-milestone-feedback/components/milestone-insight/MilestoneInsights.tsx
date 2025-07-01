import React, { useEffect, useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { getProjectTeamService } from "@/services/project-service";
import DatePicker from "@/components/common/inputs/DatePicker";
import { Dropdown } from "@trumio/trumio-design-system";
import { TeamMember } from "@/constraints/types/project-types";
import { DropdownOption } from "@/constraints/types/form-types";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import PullRequestInsights from "./PullRequestInsights";
import MeetingInsights from "./MeetingInsights";
import { getMilestoneInsightsSelectedDateRangeService } from "@/services/project-service";
import { epochToDate } from "@/utils/date-utils";
import PlannerInsights from "./PlannerInsights";

interface MilestoneInsightsProps {
  show: boolean;
  onClose: () => void;
  projectId: string;
  milestoneId: string;
}

const MilestoneInsights: React.FC<MilestoneInsightsProps> = ({
  show,
  // onClose,
  projectId,
  milestoneId,
}) => {
  const [teamMemberOptions, setTeamMemberOptions] = useState<DropdownOption[]>(
    []
  );
  const [selectedTalent, setSelectedTalent] = useState("");

  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const fetchSelectedDateRange = async () => {
      if (!projectId || !milestoneId || !selectedTalent) return;
      const data = await getMilestoneInsightsSelectedDateRangeService(
        projectId,
        milestoneId,
        selectedTalent
      );
      if (data) {
        setStartDate(epochToDate(data.start_date));
        setEndDate(epochToDate(data.end_date));
      }
    };
    fetchSelectedDateRange();
  }, [projectId, milestoneId, selectedTalent]);

  useEffect(() => {
    const fetchTeamMemberDetails = async () => {
      if (!projectId) return;
      try {
        const data = await getProjectTeamService(projectId);
        if (data) {
          setTeamMemberOptions(
            data
              .filter((member: TeamMember) => member.isDocumentSigned === true)
              .map((member: TeamMember) => ({
                value: member.id,
                label: member.firstName + " " + member.lastName,
              }))
          );
        }
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Error fetching team members");
      }
    };
    fetchTeamMemberDetails();
  }, [projectId]);

  return (
    <div
      className={`fixed right-[60px] w-96 bg-white shadow-lg overflow-y-auto z-30 transform transition-transform duration-300 ease-in-out ${show ? "translate-x-0" : "translate-x-full"}`}
      style={{ top: 66, height: "calc(100vh - 66px)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h2 className="text-lg font-semibold">AI Insights</h2>
        {/* <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Close AI Insights"
        >
          <X size={0} className="bg-red-400 p-1.5 rounded-full" />
        </button> */}
      </div>
      <div className="p-4 flex flex-col gap-6">
        {/* Talent Dropdown */}
        <div>
          <Dropdown
            label="Select Talent"
            options={teamMemberOptions}
            onChange={(selected) => {
              if (Array.isArray(selected)) {
                setSelectedTalent(selected[0]?.value || "");
              } else {
                setSelectedTalent(selected?.value || "");
              }
            }}
            placeholder="Select Talent"
          />
        </div>
        <div className="flex flex-col">
          <div className="flex flex-row gap-6">
            <DatePicker
              date={startDate}
              setDate={setStartDate}
              placeholder="Select start date"
              label="Start Date"
            />
            <DatePicker
              date={endDate}
              setDate={setEndDate}
              placeholder="Select end date"
              label="End Date"
            />
          </div>
        </div>
        {!selectedTalent || !startDate || !endDate ? (
          <div className="pt-4 px-4">
            <p className="text-sm text-gray-500">
              Please select a talent and date range
            </p>
          </div>
        ) : (
          <Accordion
            type="multiple"
            className="w-full"
            defaultValue={["pull-requests", "meeting-insights"]}
          >
            {/* PRs opened or closed in the date range */}
            <PullRequestInsights
              projectId={projectId}
              milestoneId={milestoneId}
              selectedTalent={selectedTalent}
              startDate={startDate}
              endDate={endDate}
            />
            {/* Meetings that happened in this date range */}
            <MeetingInsights
              projectId={projectId}
              milestoneId={milestoneId}
              selectedTalent={selectedTalent}
              startDate={startDate}
              endDate={endDate}
            />
            {/* Tasks created in the date range */}
            <PlannerInsights
              selectedTalent={selectedTalent}
              startDate={startDate}
              endDate={endDate}
            />
          </Accordion>
        )}
      </div>
    </div>
  );
};

export default MilestoneInsights;
