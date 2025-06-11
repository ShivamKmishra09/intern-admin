import { MeetingAttendanceType } from "@/constraints/types/project-details-types";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

// const getStatusColor = (status: string) => {
//     switch (status.toLowerCase()) {
//         case "completed":
//         case "approved":
//         case "merged":
//             return "bg-green-100 text-green-800";
//         case "in progress":
//         case "in review":
//             return "bg-blue-100 text-blue-800";
//         case "pending":
//             return "bg-yellow-100 text-yellow-800";
//         case "absent":
//             return "bg-red-100 text-red-800";
//         default:
//             return "bg-gray-100 text-gray-800";
//     }
// };

interface MeetingAttendanceCardProps {
  meeting: MeetingAttendanceType;
}

const MeetingAttendanceCard: React.FC<MeetingAttendanceCardProps> = ({
  meeting,
}) => {
  // const statusColor = getStatusColor(meeting.attendanceIntervals.length > 0 ? "Present" : "Absent");

  return (
    <Card
      key={meeting.id}
      className="p-0 bg-white border border-gray-100 shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <Calendar className="text-orange-600" size={18} />
          <span className="font-medium text-base">{meeting.meetingType}</span>
          <span className="text-gray-500 text-sm">
            {new Date(meeting.meetingDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {/* <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Badge className={statusColor + " cursor-help"}>
                                    {meeting.attendanceIntervals.length > 0 ? status : "Absent"}
                                </Badge>
                            </TooltipTrigger>
                            <TooltipContent>
                                {status === "Present"
                                    ? "Attended for more than 30 minutes."
                                    : "Attended for 30 minutes or less."}
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider> */}
          <span className="flex items-center gap-1 text-gray-700 text-sm">
            <Clock className="w-4 h-4 text-gray-400" />
            {Math.round(meeting.totalMeetingDurationInSeconds / 60)} min
          </span>
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="bg-gray-50 rounded-lg p-2 mt-2">
          <div className="flex font-semibold text-xs text-gray-600 border-b border-gray-200 pb-1 mb-1">
            <span className="w-1/3">Join</span>
            <span className="w-1/3">Leave</span>
            <span className="w-1/3">Duration</span>
          </div>
          {meeting.attendanceIntervals.map((interval, index) => {
            const joinTime = new Date(interval.joinDateTime).toLocaleTimeString(
              [],
              { hour: "2-digit", minute: "2-digit" }
            );
            const leaveTime = new Date(
              interval.leaveDateTime
            ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            const intervalDuration = Math.round(
              interval.durationInSeconds / 60
            );
            return (
              <div
                key={index}
                className="flex items-center text-xs text-gray-700 py-1 border-b last:border-b-0 border-gray-100"
              >
                <span className="w-1/3 flex items-center gap-1">
                  <ArrowRight className="w-3 h-3 text-green-500" />
                  {joinTime}
                </span>
                <span className="w-1/3 flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3 text-red-500" />
                  {leaveTime}
                </span>
                <span className="w-1/3">{intervalDuration} min</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default MeetingAttendanceCard;
