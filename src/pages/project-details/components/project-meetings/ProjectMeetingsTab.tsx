import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import MeetingAnalytics from "./MeetingAnalytics";
import MeetingsList from "./MeetingsList";
import { ProjectMeetingsProps } from "@/constraints/types/project-details-types";

const ProjectMeetingsTab: React.FC<ProjectMeetingsProps> = ({ project }) => {
  return (
    <div className="space-y-6">
      <Card className="h-full border-none shadow-none bg-white">
        <CardContent className="space-y-6">
          {/* Analytics Section */}
          <MeetingAnalytics />
        </CardContent>
      </Card>
      <Card className="h-full border-none shadow-none bg-white">
        <CardContent>
          <MeetingsList project={project} />
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectMeetingsTab;
