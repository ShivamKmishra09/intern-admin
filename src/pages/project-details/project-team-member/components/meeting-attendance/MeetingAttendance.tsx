import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Calendar, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import MeetingAttendanceCard from "./MeetingAttendanceCard";
import {
  getProjectMeetingAttendanceService,
  getProjectMeetingAttendanceStatsService,
} from "@/services/project-service";
import PaginatedList from "@/components/common/lists/PaginatedList";
import React from "react";
import { useState, useEffect } from "react";
import {
  MeetingAttendanceType,
  ProjectMeetingAttendanceMeta,
} from "@/constraints/types/project-details-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import EmptyMeeting from "./EmptyMeeting";
import MeetingAttendanceLoader from "./MeetingAttendanceLoader";

interface MeetingAttendanceProps {
  projectId: string;
  userId: string;
}

const MeetingAttendance: React.FC<MeetingAttendanceProps> = ({
  projectId,
  userId,
}) => {
  const [avgAttendanceDuration, setAvgAttendanceDuration] = useState(0);
  const [totalMeetings, setTotalMeetings] = useState(0);

  useEffect(() => {
    getMeetingAttendanceStats(projectId, userId);
  }, [projectId, userId]);

  const getMeetingAttendanceStats = async (
    projectId: string,
    userId: string
  ) => {
    try {
      const response = await getProjectMeetingAttendanceStatsService(
        projectId,
        userId
      );
      setAvgAttendanceDuration(response?.avgMeetingDurationInSeconds || 0);
      setTotalMeetings(response?.totalMeetings || 0);
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "Failed to load project meetings."
      );
    }
  };

  const loadMoreMeetings = async (page: number, pageSize: number) => {
    try {
      const metaData: ProjectMeetingAttendanceMeta = {
        projectId,
        userId,
        page,
        pageSize,
      };
      const { data, metadata } =
        await getProjectMeetingAttendanceService(metaData);
      return {
        data,
        metadata,
      };
    } catch (error: unknown) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "Failed to load project meetings."
      );
      return {
        data: [],
        metadata: {
          currentPage: page,
          pageSize,
          totalRecords: 0,
          hasNextPage: false,
        },
      };
    }
  };

  const loader = (
    <div className="flex flex-col gap-4">
      {[...Array(3)].map((_, idx) => (
        <MeetingAttendanceLoader key={idx} />
      ))}
    </div>
  );
  return (
    <AccordionItem
      value="meeting-attendance"
      className="border-0 bg-white rounded-lg shadow-sm w-full"
    >
      <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="text-orange-600" size={20} />
            <span className="text-lg text-grey-heading font-bold">
              Meeting Attendance
            </span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  This section shows your attendance for project meetings,
                  including join/leave times and total duration.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <span className="text-sm text-gray-500 flex gap-4 mt-1 font-normal">
            <span className="font-normal">
              Meetings: <span className="font-bold">{totalMeetings}</span>
            </span>
            <span className="font-normal">
              Avg Duration:{" "}
              <span className="font-bold">
                {Math.round(avgAttendanceDuration / 60)} min
              </span>
            </span>
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="mb-4">
          <div className="text-sm text-gray-500">
            Detailed breakdown of your participation in each meeting.
          </div>
        </div>
        <PaginatedList
          renderItem={(meeting: MeetingAttendanceType) => (
            <MeetingAttendanceCard meeting={meeting} />
          )}
          loadMore={loadMoreMeetings}
          pageSize={5}
          className="p-2 space-y-4"
          emptyComponent={<EmptyMeeting />}
          loader={loader}
        />
      </AccordionContent>
    </AccordionItem>
  );
};

export default MeetingAttendance;
