import React, { useState } from "react";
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
  Video,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Search,
  Filter,
} from "lucide-react";
import { ScrumMeeting } from "@/constraints/types/project-types";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

interface ProjectMeetingsProps {
  project: {
    scrumMeetings?: ScrumMeeting[];
  };
}

const MEETING_TYPES = [
  "All",
  "Scrum",
  "Doubt Session",
  "Architecture Planning",
  "Code Review",
  "Sprint Planning",
  "Retrospective",
  "Miscellaneous",
];

const ProjectMeetingsTab: React.FC<ProjectMeetingsProps> = ({ project }) => {
  const [expandedMeetings, setExpandedMeetings] = useState<
    Record<string, boolean>
  >({});
  const [searchTerm, setSearchTerm] = useState("");
  const [meetingType, setMeetingType] = useState("All");

  const toggleMeeting = (meetingId: string) => {
    setExpandedMeetings((prev) => ({
      ...prev,
      [meetingId]: !prev[meetingId],
    }));
  };

  const isExpanded = (meetingId: string) =>
    expandedMeetings[meetingId] || false;

  const filteredMeetings = project.scrumMeetings?.filter((meeting) => {
    const matchesSearch =
      meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = meetingType === "All" || meeting.type === meetingType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <Card className="h-full border-none shadow-none bg-white">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Video size={18} />
                Meetings
              </CardTitle>
              <CardDescription>
                Recent team meetings and discussions
              </CardDescription>
            </div>
            <Badge variant="outline" className="mt-2 sm:mt-0">
              {filteredMeetings?.length || 0} meetings
            </Badge>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search meetings..."
                className="pl-9 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter size={16} />
                  {meetingType === "All" ? "All Meeting Types" : meetingType}
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {MEETING_TYPES.map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => setMeetingType(type)}
                    className={meetingType === type ? "bg-gray-100" : ""}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMeetings?.map((meeting) => (
              <Card
                key={meeting.id}
                className="border-none shadow-card transition-all hover:shadow-md overflow-hidden bg-white"
              >
                <CardHeader
                  className="pb-2 cursor-pointer"
                  onClick={() => toggleMeeting(meeting.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        <MessageCircle size={16} className="text-blue-500" />
                        {meeting.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <span className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          {new Date(meeting.date).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Clock size={14} className="mr-1" />
                          {meeting.startTime} - {meeting.endTime}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1 bg-blue-50 text-blue-700 border-blue-200"
                      >
                        <Users size={14} />
                        {meeting.participants.length} Participants
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        aria-label={
                          isExpanded(meeting.id)
                            ? "Collapse meeting details"
                            : "Expand meeting details"
                        }
                      >
                        {isExpanded(meeting.id) ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {isExpanded(meeting.id) && (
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
                            <li
                              key={index}
                              className="flex items-start gap-2 text-sm"
                            >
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
                            <div className="flex items-center gap-1 bg-white border border-gray-100 hover:bg-gray-50 rounded-full px-3 py-1 text-xs transition-colors cursor-default">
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
            ))}

            {!filteredMeetings?.length && (
              <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
                <Video size={48} className="mx-auto mb-4 opacity-30" />
                <p className="font-medium">No meetings found</p>
                <p className="text-sm mt-1">
                  {project.scrumMeetings?.length
                    ? "Try adjusting your search or filter criteria"
                    : "Team meetings will appear here once scheduled"}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectMeetingsTab;
