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
  Video,
} from "lucide-react";
import { ScrumMeeting } from "@/constraints/types/project-types";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";

interface ProjectMeetingsProps {
  project: {
    scrumMeetings?: ScrumMeeting[];
  };
}

const ProjectMeetings: React.FC<ProjectMeetingsProps> = ({ project }) => {
  return (
    <div className="space-y-6">
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video size={18} />
            Scrum Meetings
          </CardTitle>
          <CardDescription>
            Recent team meetings and discussions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {project.scrumMeetings?.map((meeting) => (
              <Card
                key={meeting.id}
                className="border border-gray-200 transition-all hover:shadow-md"
              >
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        <MessageCircle size={16} className="text-blue-500" />
                        {meeting.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <span>
                          {new Date(meeting.date).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span>
                          {meeting.startTime} - {meeting.endTime}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 bg-blue-50 text-blue-700 border-blue-200"
                    >
                      <Users size={14} />
                      {meeting.participants.length} Participants
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                        <MessageCircle size={16} className="text-gray-500" />
                        Summary
                      </h4>
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
                        {meeting.summary}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                        <ListChecks size={16} className="text-gray-500" />
                        Action Items
                      </h4>
                      <ul className="space-y-2 bg-gray-50 p-3 rounded-md">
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
                          <div
                            key={index}
                            className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-xs"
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
              </Card>
            ))}

            {!project.scrumMeetings?.length && (
              <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg">
                <Video size={48} className="mx-auto mb-4 opacity-30" />
                <p>No scrum meetings recorded yet</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectMeetings;
