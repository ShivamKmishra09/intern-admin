import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@trumio/trumio-design-system";
import {
  CheckSquare,
  ListChecks,
  MessageCircle,
  Users,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
} from "lucide-react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ScrumMeeting } from "@/constraints/types/project-types";
import { DateTime } from "luxon";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import ExpandableText from "@/components/common/cards/ExpandableText";
import { INITIAL_TRANSCRIPT_COUNT } from "@/static/constants/core-constants";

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
  const [showAllTranscripts, setShowAllTranscripts] = useState(false);

  const startTime = DateTime.fromISO(meeting.startTime).toMillis();
  const endTime = DateTime.fromISO(meeting.endTime).toMillis();
  const date = DateTime.fromISO(meeting.date).toMillis();

  const transcriptBlocks = meeting.transcript.speakerBlocks || [];
  const displayedTranscripts = showAllTranscripts
    ? transcriptBlocks
    : transcriptBlocks.slice(0, INITIAL_TRANSCRIPT_COUNT);

  const hasMoreTranscripts = transcriptBlocks.length > INITIAL_TRANSCRIPT_COUNT;

  return (
    <Card className="border-none shadow-card transition-all hover:shadow-md overflow-hidden bg-white mb-4">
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
                {formatEpochToHumanReadable(startTime, {
                  includeDate: false,
                  includeTime: true,
                })}{" "}
                -{" "}
                {formatEpochToHumanReadable(endTime, {
                  includeDate: false,
                  includeTime: true,
                })}
              </span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge
              label={`${meeting.participants.length} participants`}
              type="deactivated"
            />
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
      </CardHeader>
      {expanded && (
        <CardContent className="pb-4 animate-in fade-in-50 duration-200">
          <div className="space-y-6">
            {/* Summary Section */}
            <div>
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-800">
                <MessageCircle size={16} className="text-blue-500" />
                Summary
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {meeting.summary}
                </p>
              </div>
            </div>

            {/* Action Items Section */}
            <div>
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-800">
                <ListChecks size={16} className="text-green-500" />
                Action Items
              </h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="space-y-3">
                  {meeting.actionItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckSquare
                        size={16}
                        className="text-green-500 mt-1 flex-shrink-0"
                      />
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Participants Section */}
            <div>
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-800">
                <Users size={16} className="text-purple-500" />
                Participants
              </h4>
              <div className="flex flex-wrap gap-2">
                {meeting.participants.map((participant, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 bg-gray-50 hover:bg-gray-100 rounded-lg px-2 py-1 text-xs transition-colors cursor-default border border-gray-200"
                  >
                    <GenericAvatar
                      name={participant.name}
                      size="xs"
                      className="h-6 w-6"
                    />
                    <span className="text-gray-700 font-medium">
                      {participant.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {transcriptBlocks.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold flex items-center gap-2 text-gray-800">
                    <FileText size={16} className="text-indigo-500" />
                    Transcript
                  </h4>
                </div>

                <div className="bg-gray-50 rounded-lg border border-gray-200">
                  <div
                    className={`${!showAllTranscripts ? "max-h-80 overflow-y-auto" : ""} p-4`}
                  >
                    <div className="space-y-4">
                      {displayedTranscripts.map((block, index) => (
                        <div key={index} className="group rounded-lg p-3 -m-2">
                          <div className="flex gap-4">
                            <div className="flex-shrink-0 pt-1">
                              <GenericAvatar
                                name={block.speaker.name}
                                size="sm"
                                className="h-8 w-8 ring-2 ring-white shadow-sm"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-2">
                                <span className="text-sm font-semibold text-gray-900">
                                  {block.speaker.name}
                                </span>
                                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full font-medium">
                                  {formatEpochToHumanReadable(block.startTime, {
                                    truncateYear: false,
                                    includeDate: false,
                                    includeTime: true,
                                  })}
                                </span>
                              </div>
                              <div className="prose prose-sm max-w-none">
                                <p className="text-sm text-gray-700 leading-relaxed m-0">
                                  <ExpandableText>{block.words}</ExpandableText>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {hasMoreTranscripts && (
                    <div className=" bg-gray-100 px-4 py-2">
                      <button
                        onClick={() =>
                          setShowAllTranscripts(!showAllTranscripts)
                        }
                        className="text-xs text-indigo-600 hover:text-indigo-800 transition-colors font-medium flex items-center gap-1"
                      >
                        {showAllTranscripts ? (
                          <>
                            <ChevronUp size={12} />
                            View less
                          </>
                        ) : (
                          <>
                            <ChevronDown size={12} />
                            View{" "}
                            {transcriptBlocks.length -
                              INITIAL_TRANSCRIPT_COUNT}{" "}
                            more
                          </>
                        )}
                      </button>
                    </div>
                    // </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default MeetingCard;
