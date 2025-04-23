import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
  BarChart,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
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
import MultipleLineChart from "@/components/common/charts/MultipleLineChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

// Sample data for sentiment analysis
const sentimentData = [
  {
    week: "W1",
    collaboration: 3,
    communication: 3,
    leadership: 2,
    effectiveness: 3,
    problemSolving: 2,
    innovation: 2,
  },
  {
    week: "W2",
    collaboration: 4,
    communication: 3,
    leadership: 3,
    effectiveness: 4,
    problemSolving: 3,
    innovation: 2,
  },
  {
    week: "W3",
    collaboration: 4,
    communication: 4,
    leadership: 3,
    effectiveness: 4,
    problemSolving: 4,
    innovation: 3,
  },
  {
    week: "W4",
    collaboration: 5,
    communication: 4,
    leadership: 4,
    effectiveness: 5,
    problemSolving: 4,
    innovation: 4,
  },
  {
    week: "W5",
    collaboration: 4,
    communication: 5,
    leadership: 4,
    effectiveness: 4,
    problemSolving: 5,
    innovation: 4,
  },
  {
    week: "W6",
    collaboration: 5,
    communication: 5,
    leadership: 5,
    effectiveness: 5,
    problemSolving: 5,
    innovation: 5,
  },
];

// Sample participants for dropdown
const participants = [
  "Sarah Johnson",
  "Michael Chen",
  "Priya Patel",
  "David Rodriguez",
  "Emily Wilson",
];

const chartData = [
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis",
    description: "Competency trends over time",
    component: (selectedParticipant: string) => (
      <MultipleLineChart
        title="Competency Trends"
        description={`${selectedParticipant}'s performance metrics over time`}
        data={sentimentData}
        config={{
          collaboration: {
            label: "Collaboration",
            color: "var(--color-primary)",
          },
          communication: {
            label: "Communication",
            color: "var(--color-cyan)",
          },
          leadership: {
            label: "Leadership",
            color: "var(--color-success)",
          },
          effectiveness: {
            label: "Effectiveness",
            color: "var(--color-purple)",
          },
          problemSolving: {
            label: "Problem Solving",
            color: "var(--color-orange)",
          },
          innovation: {
            label: "Innovation",
            color: "var(--color-error)",
          },
        }}
        xAxisKey="week"
        trendText="Overall improvement of 66.7% since Week 1"
        trendValue={true}
        footerText="Last 6 weeks"
        height={200}
      />
    ),
    icon: <TrendingUp size={16} />,
  },
];

const AnalyticsSection: React.FC = () => {
  const [currentChartIndex, setCurrentChartIndex] = useState(0);
  const [selectedParticipant, setSelectedParticipant] = useState(
    participants[0]
  );

  const currentChart = chartData[currentChartIndex];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {currentChart.id === "sentiment-analysis" && (
            <DropdownMenu>
              <DropdownMenuTrigger className="border-grey-border" asChild>
                <Button variant="outline" size="sm" className="h-9">
                  {selectedParticipant}
                  <ChevronDown size={16} className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="border-grey-border" align="start">
                {participants.map((participant) => (
                  <DropdownMenuItem
                    key={participant}
                    onClick={() => setSelectedParticipant(participant)}
                  >
                    {participant}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      <div>
        <div className="w-full max-w-4xl">
          {currentChart.component(selectedParticipant)}
        </div>
      </div>
    </div>
  );
};

const MeetingAnalytics: React.FC = () => {
  return (
    <Card className="bg-white border-none shadow-none gap-y-0">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <BarChart size={18} />
            Meeting Analytics
          </CardTitle>
          <CardDescription>
            Performance metrics and participation analysis
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <AnalyticsSection />
      </CardContent>
    </Card>
  );
};

const MeetingsList: React.FC<ProjectMeetingsProps> = ({ project }) => {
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
              {project.scrumMeetings?.length || 0}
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
          </div>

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
  );
};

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
