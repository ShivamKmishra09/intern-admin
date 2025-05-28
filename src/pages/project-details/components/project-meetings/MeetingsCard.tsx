import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckSquare,
  ListChecks,
  MessageCircle,
  Users,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Button } from "@/components/ui/button";
import { ScrumMeeting } from "@/constraints/types/project-types";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import { DateTime } from "luxon";

interface MeetingCardProps {
  meeting: ScrumMeeting;
  expanded: boolean;
  onToggle: () => void;
}

const MeetingCard: React.FC<MeetingCardProps> = ({
  meeting,
  expanded,
  onToggle,
}) => {
  const startTime = DateTime.fromISO(meeting.startTime).toMillis();
  const endTime = DateTime.fromISO(meeting.endTime).toMillis();
  const date = DateTime.fromISO(meeting.date).toMillis();

  // Now use epoch with your utils, e.g. formatEpochToHumanReadable(epoch)
  return (
    <Card className="border-none shadow-card transition-all hover:shadow-md overflow-hidden bg-white">
      <CardHeader className="pb-2 cursor-pointer" onClick={onToggle}>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <MessageCircle size={16} className="text-blue-500" />
              {meeting.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <span className="flex items-center">
                <Calendar size={14} className="mr-1" />
                {formatEpochToHumanReadable(date)}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <Clock size={14} className="mr-1" />
                {formatEpochToHumanReadable(startTime)} -{" "}
                {formatEpochToHumanReadable(endTime)}
              </span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="flex items-center gap-1 bg-blue-50 text-primary-dark border-blue-200"
            >
              <Users size={14} />
              {meeting.participants.length} Participants
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              aria-label={
                expanded ? "Collapse meeting details" : "Expand meeting details"
              }
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </Button>
          </div>
        </div>
      </CardHeader>
      {expanded && (
        <CardContent className="pb-4 animate-in fade-in-50 duration-200">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <MessageCircle size={16} className="text-gray-500" />
                Summary
              </h4>
              <p className="text-sm text-gray-700 bg-white p-3 rounded-md border border-gray-100">
                {meeting.summary}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <ListChecks size={16} className="text-gray-500" />
                Action Items
              </h4>
              <ul className="space-y-2 bg-white p-3 rounded-md border border-gray-100">
                {meeting.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckSquare
                      size={16}
                      className="text-green-500 mt-0.5 flex-shrink-0"
                    />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <Users size={16} className="text-gray-500" />
                Participants
              </h4>
              <div className="flex flex-wrap gap-2">
                {meeting.participants.map((participant, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 bg-white border border-gray-100 hover:bg-gray-50 rounded-full px-3 py-1 text-xs transition-colors cursor-default"
                  >
                    <GenericAvatar
                      name={participant.name}
                      size="xs"
                      className="h-5 w-5 mr-1"
                    />
                    {participant.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default MeetingCard;
