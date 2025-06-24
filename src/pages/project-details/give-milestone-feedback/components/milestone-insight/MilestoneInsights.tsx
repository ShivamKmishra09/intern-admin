import { PanelRightClose } from "lucide-react";
import React, { useEffect, useState } from "react";
// import { Smile, Meh, Frown } from "react-feather";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  getPullRequestInsightsService,
  getProjectMeetingInsightsService,
  getProjectTeamService,
} from "@/services/project-service";
import {
  MeetingInsights,
  PullRequestInsights,
} from "@/constraints/types/milestone-insights-types";
import DatePicker from "@/components/common/inputs/DatePicker";
import { dateToEpoch } from "@/utils/date-utils";
import MeetingInsightCard from "./MeetingInsightCard";
import PullRequestInsightCard from "./PullRequestInsightCard";
import { Dropdown } from "@trumio/trumio-design-system";
import { TeamMember } from "@/constraints/types/project-types";
import { DropdownOption } from "@/constraints/types/form-types";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";

interface MilestoneInsightsProps {
  show: boolean;
  onClose: () => void;
  projectId: string;
  milestoneId: string;
}

// const meetingInsights = {
//   avgParticipation: 87,
//   sentiment: "positive" as "positive" | "neutral" | "negative",
//   notes: "Great collaboration overall. Keep up the good work!",
// };

// const sentimentIcon = {
//   positive: <Smile className="text-green-500" size={18} />,
//   neutral: <Meh className="text-yellow-500" size={18} />,
//   negative: <Frown className="text-red-500" size={18} />,
// };

const MilestoneInsights: React.FC<MilestoneInsightsProps> = ({
  show,
  onClose,
  projectId,
  milestoneId,
}) => {
  const [teamMemberOptions, setTeamMemberOptions] = useState<DropdownOption[]>(
    []
  );
  const [selectedTalent, setSelectedTalent] = useState("");
  const [pullRequests, setPullRequests] = useState<PullRequestInsights[]>([]);
  const [meetingInsights, setMeetingInsights] = useState<MeetingInsights[]>([]);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const fetchPullRequests = async () => {
      if (
        !projectId ||
        !milestoneId ||
        !selectedTalent ||
        !startDate ||
        !endDate
      )
        return;
      try {
        const data = await getPullRequestInsightsService(
          projectId,
          milestoneId,
          selectedTalent,
          dateToEpoch(startDate),
          dateToEpoch(endDate)
        );
        if (data) {
          setPullRequests(data);
        }
      } catch (error) {
        showToastMessage(
          ToastType.ERROR,
          "Error fetching pull request insights"
        );
      }
    };
    fetchPullRequests();
  }, [projectId, milestoneId, selectedTalent, startDate, endDate]);

  useEffect(() => {
    const fetchMeetingInsights = async () => {
      if (!projectId || !selectedTalent || !startDate || !endDate) return;
      try {
        const data = await getProjectMeetingInsightsService(
          projectId,
          milestoneId,
          selectedTalent,
          dateToEpoch(startDate),
          dateToEpoch(endDate)
        );
        if (data) {
          setMeetingInsights(data);
        }
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Error fetching meeting insights");
      }
    };
    fetchMeetingInsights();
  }, [projectId, selectedTalent, startDate, endDate]);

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
      className={`fixed right-0 w-96 bg-white shadow-lg overflow-y-auto z-30 transform transition-transform duration-300 ease-in-out ${show ? "translate-x-0" : "translate-x-full"}`}
      style={{ top: 66, height: "calc(100vh - 66px)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h2 className="text-lg font-semibold">AI Insights</h2>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Close AI Insights"
        >
          <PanelRightClose size={20} />
        </button>
      </div>
      {(!selectedTalent || !startDate || !endDate) && (
        <div className="pt-4 px-4">
          <p className="text-sm text-gray-500">
            Please select a talent and date range
          </p>
        </div>
      )}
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
        {/* Accordion Sections */}
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={["pull-requests", "meeting-insights"]}
        >
          {/* Pull Requests */}
          <AccordionItem value="pull-requests">
            <AccordionTrigger className="hover:no-underline">
              Pull Requests
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {pullRequests.length === 0 && (
                  <p className="text-sm text-gray-500">
                    No pull requests found
                  </p>
                )}
                {pullRequests.map((pullRequestInsight) => (
                  <PullRequestInsightCard
                    key={pullRequestInsight.id}
                    pullRequestInsight={pullRequestInsight}
                  />
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          {/* Meeting Insights */}
          <AccordionItem value="meeting-insights">
            <AccordionTrigger className="hover:no-underline">
              Meetings Insights
            </AccordionTrigger>
            <AccordionContent>
              {/* <div className="flex items-center gap-4 mb-2">
                <span className="text-sm text-gray-600">
                  Avg. Participation:
                </span>
                <span className="font-bold text-gray-900">
                  {meetingInsights.avgParticipation}%
                </span>
              </div> */}
              {/* <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-600">User Sentiment:</span>
                <span className="flex items-center gap-1 font-bold">
                  {sentimentIcon[meetingInsights.sentiment]}
                  {meetingInsights.sentiment.charAt(0).toUpperCase() +
                    meetingInsights.sentiment.slice(1)}
                </span>
              </div> */}
              <ul className="space-y-2">
                {meetingInsights.length === 0 && (
                  <p className="text-sm text-gray-500">
                    No meeting insights found
                  </p>
                )}
                {meetingInsights.map((insight) => {
                  return (
                    <MeetingInsightCard key={insight.id} insight={insight} />
                  );
                })}
              </ul>
            </AccordionContent>
          </AccordionItem>

          {/* Notes */}
          {/* <AccordionItem value="notes">
            <AccordionTrigger>Notes</AccordionTrigger>
            <AccordionContent>
              <div className="bg-gray-50 rounded px-3 py-2 text-gray-700 text-sm">
                {meetingInsights.notes}
              </div>
            </AccordionContent>
          </AccordionItem> */}
        </Accordion>
      </div>
    </div>
  );
};

export default MilestoneInsights;
