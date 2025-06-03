import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Video, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  ProjectMeetingsProps,
  ScrumMeeting,
} from "@/constraints/types/project-types";
import PaginatedList from "@/components/common/lists/PaginatedList";
import MeetingsCardSkeleton from "./MeetingsLoader";
import MeetingCard from "./MeetingsCard";
import EmptyMeeting from "./EmptyMeeting";
import { getProjectMeetingService } from "@/services/project-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

const MeetingsList: React.FC<ProjectMeetingsProps> = ({ project }) => {
  const [expandedMeetings, setExpandedMeetings] = useState<
    Record<string, boolean>
  >({});
  const [searchTerm, setSearchTerm] = useState("");
  // const [meetingType, setMeetingType] = useState("All"); // Commented out as per prompt
  const [meetingCount, setMeetingCount] = useState(0);
  const [reset, setReset] = useState(false);
  const initialLoad = useRef(true);

  // Reset pagination when search changes
  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }
    setReset((prev) => !prev);
  }, [searchTerm]);

  const toggleMeeting = (meetingId: string) => {
    setExpandedMeetings((prev) => ({
      ...prev,
      [meetingId]: !prev[meetingId],
    }));
  };

  const loadMoreMeetings = async (page: number, pageSize: number) => {
    try {
      const metaData = {
        page,
        pageSize,
        searchQuery: searchTerm,
        projectId: project.id,
      };

      const { data, metadata } = await getProjectMeetingService(metaData);
      setMeetingCount(metadata.totalRecords);
      return {
        data,
        metadata,
      };
    } catch (error) {
      showToastMessage(ToastType.ERROR, "Failed to load project meetings.");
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
    <div className="flex flex-col gap-2">
      {[...Array(2)].map((_, idx) => (
        <MeetingsCardSkeleton key={idx} />
      ))}
    </div>
  );

  return (
    <Card className="bg-white border-none shadow-none gap-y-0">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Video size={18} />
            Meetings
            <Badge
              variant="secondary"
              className="ml-1 bg-primary-light text-primary-dark font-medium"
            >
              {meetingCount}
            </Badge>
          </CardTitle>
          <CardDescription>Team meetings and discussions</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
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
              {/* 
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter size={16} />
                    {meetingType === "All" ? "All Meeting Types" : meetingType}
                    <ChevronDown size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {meetingTypes.map((type) => (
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
              */}
            </div>
          </div>
          <PaginatedList
            renderItem={(meeting: ScrumMeeting) => (
              <MeetingCard
                meeting={meeting}
                expanded={!!expandedMeetings[meeting.id]}
                onToggle={() => toggleMeeting(meeting.id)}
              />
            )}
            loader={loader}
            loadMore={loadMoreMeetings}
            pageSize={5}
            className="p-2"
            emptyComponent={<EmptyMeeting />}
            reset={reset}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default MeetingsList;
