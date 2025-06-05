import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import {
  ChevronLeft,
  Calendar,
  CheckCircle,
  MessageSquare,
  Award,
  Star,
  ThumbsUp,
  Send,
  Clock,
  Info,
} from "react-feather";
import { useNavigate, useParams } from "react-router-dom";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TalentProfileHeader } from "@trumio/trumio-design-system";
import {
  Accordion as InnerAccordion,
  AccordionItem as InnerAccordionItem,
  AccordionTrigger as InnerAccordionTrigger,
  AccordionContent as InnerAccordionContent,
} from "@/components/ui/accordion";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { ArrowRight, ArrowLeft } from "lucide-react";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";

// Types for feedback
type FeedbackType =
  | "SELF"
  | "PEER_TO_PEER"
  | "MANAGER_TO_PEER"
  | "MANAGER_TO_TEAM";

type Competency = {
  id: string;
  name: string;
  rating: number;
  comment?: string;
};

type Feedback = {
  id: string;
  createdAt: number;
  updatedAt: number;
  type: FeedbackType;
  milestoneId: string;
  projectId: string;
  giver: {
    userId: string;
    userType: string;
    orgSlugId?: string;
  };
  receiver: {
    userId: string;
    userType: string;
    teamId?: string;
  };
  overallScore: number;
  isKudos: boolean;
  isWow: boolean;
  competencies: Competency[];
  areasOfDevelopment?: string[];
  recognition?: string;
  qualitativeFeedback?: string;
};

type MeetingAttendance = {
  id: string;
  metadata: {
    userId: string;
    meetingId: string;
    attendance: Array<{
      reportId: string;
      attendanceIntervals: Array<{
        joinDateTime: string;
        leaveDateTime: string;
        durationInSeconds: number;
      }>;
    }>;
    projectId: string;
    meetingDate: string;
    meetingType: string;
    msUserId: string;
    createdAt: { $numberLong: string };
    updatedAt: { $numberLong: string };
  };
  createdAt: { $numberLong: string };
  isDeleted: boolean;
  timestamp: { $date: string };
  updatedAt: { $numberLong: string };
};

type ProjectTask = {
  id: string;
  plannerId: string;
  projectId: string;
  taskId: string;
  completedDateTime: string | null;
  createdAt: { $numberLong: string };
  dueDateTime: string | null;
  isDeleted: boolean;
  startDateTime: string | null;
  taskCreatedDateTime: string;
  taskPercentComplete: number;
  taskTitle: string;
  updatedAt: { $numberLong: string };
  userId: string;
};

// Mock data for talent info and stats
const mockTalentData: {
  projectName: string;
  projectId: string;
  talentInfo: {
    name: string;
    role: string;
    email: string;
    avatar: string;
    joinDate: string;
    stats: {
      tasksCompleted: number;
      milestonesCompleted: number;
      feedbacksReceived: number;
      feedbacksGiven: number;
      meetingAttendance: string;
    };
  };
  tasks: ProjectTask[];
  milestones: Array<{
    id: string;
    title: string;
    dueDate: string;
    submissions: Array<{
      id: number;
      description: string;
      link: string;
      epochTime: number;
      status: string;
    }>;
  }>;
  feedbacksReceived: Feedback[];
  feedbacksGiven: Feedback[];
  meetingAttendance: MeetingAttendance[];
} = {
  projectName: "Flex TPA Admin Dashboard",
  projectId: "PRJ-2024-001",
  talentInfo: {
    name: "Sarah Chen",
    role: "Senior Frontend Developer",
    email: "sarah.chen@trucode.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    joinDate: "2024-01-15",
    stats: {
      tasksCompleted: 28,
      milestonesCompleted: 5,
      feedbacksReceived: 12,
      feedbacksGiven: 8,
      meetingAttendance: "95%",
    },
  },
  tasks: [
    {
      id: "6841354a5821ae1dfdf6e385",
      plannerId: "p5JijmoPGUy1VpSpzwswBOEAACmi",
      projectId: "680f8cd302ea0cf92e184c97",
      taskId: "pQNGokMY5UC5-6gPT3smiOEABQ6E",
      completedDateTime: "2025-06-05T06:10:16.4791866Z",
      createdAt: { $numberLong: "1749103946757" },
      dueDateTime: null,
      isDeleted: false,
      startDateTime: null,
      taskCreatedDateTime: "2025-06-02T03:57:15.5754886Z",
      taskPercentComplete: 100,
      taskTitle: "Implement password encryption and security measures.",
      updatedAt: { $numberLong: "1749117266035" },
      userId: "682457e4f9b0f15dd9488456",
    },
    {
      id: "6841354a5821ae1dfdf6e386",
      plannerId: "p5JijmoPGUy1VpSpzwswBOEAACmi",
      projectId: "680f8cd302ea0cf92e184c97",
      taskId: "pQNGokMY5UC5-6gPT3smiOEABQ6F",
      completedDateTime: null,
      createdAt: { $numberLong: "1749103946758" },
      dueDateTime: "2025-06-10T23:59:59.000Z",
      isDeleted: false,
      startDateTime: "2025-06-06T09:00:00.000Z",
      taskCreatedDateTime: "2025-06-03T10:00:00.000Z",
      taskPercentComplete: 60,
      taskTitle: "Integrate OAuth2 login for external providers.",
      updatedAt: { $numberLong: "1749117266036" },
      userId: "682457e4f9b0f15dd9488456",
    },
    {
      id: "6841354a5821ae1dfdf6e387",
      plannerId: "p5JijmoPGUy1VpSpzwswBOEAACmi",
      projectId: "680f8cd302ea0cf92e184c97",
      taskId: "pQNGokMY5UC5-6gPT3smiOEABQ6G",
      completedDateTime: null,
      createdAt: { $numberLong: "1749103946759" },
      dueDateTime: "2025-06-15T23:59:59.000Z",
      isDeleted: false,
      startDateTime: null,
      taskCreatedDateTime: "2025-06-04T11:00:00.000Z",
      taskPercentComplete: 20,
      taskTitle: "Refactor user profile page for better performance.",
      updatedAt: { $numberLong: "1749117266037" },
      userId: "682457e4f9b0f15dd9488456",
    },
  ],
  milestones: [
    {
      id: "673f3c26fc73710771bfe03e",
      title: "Dashboard MVP Release",
      dueDate: "2024-02-15",
      submissions: [
        {
          id: 1,
          description: "Initial dashboard implementation with core features",
          link: "https://github.com/trucode/flex-tpa-admin-fe/pull/123",
          epochTime: 1707955200,
          status: "Approved",
        },
        {
          id: 2,
          description: "Performance optimization and bug fixes",
          link: "https://github.com/trucode/flex-tpa-admin-fe/pull/145",
          epochTime: 1708041600,
          status: "Approved",
        },
      ],
    },
    {
      id: "67468ef575c08e9d1a137ea2",
      title: "Team Collaboration Features",
      dueDate: "2024-03-15",
      submissions: [
        {
          id: 3,
          description: "Real-time updates and notifications system",
          link: "https://github.com/trucode/flex-tpa-admin-fe/pull/167",
          epochTime: 1710460800,
          status: "In Review",
        },
      ],
    },
  ],
  feedbacksReceived: [
    {
      id: "6749b22507d187d9941efb73",
      createdAt: 1732882981885,
      updatedAt: 1732882981885,
      type: "MANAGER_TO_PEER" as FeedbackType,
      milestoneId: "673f3c26fc73710771bfe03e",
      projectId: "673f3c26fc73710771bfe03d",
      giver: {
        userId: "64e3774eddb6aade15392440",
        userType: "CLIENT",
        orgSlugId: "66e1248634f10fd6e0da27fe",
      },
      receiver: {
        userId: "67078a36ab23e90ffd91a191",
        userType: "TALENT",
      },
      overallScore: 4.2,
      isKudos: true,
      isWow: false,
      competencies: [
        {
          id: "67497910ee257cea5ae0f464",
          name: "Technical Excellence",
          rating: 4.5,
          comment:
            "Sarah's implementation of the dashboard was technically sound and well-architected. She made excellent use of React hooks and maintained clean code structure.",
        },
        {
          id: "67497910ee257cea5ae0f46a",
          name: "Code Quality",
          rating: 4,
          comment:
            "The code is well-documented and follows best practices. Good use of TypeScript types and interfaces.",
        },
        {
          id: "67497910ee257cea5ae0f467",
          name: "Problem Solving",
          rating: 5,
          comment:
            "Excellent problem-solving skills demonstrated in handling complex state management and data flow challenges.",
        },
        {
          id: "67497910ee257cea5ae0f46d",
          name: "Communication",
          rating: 4,
          comment:
            "Clear communication during code reviews and team meetings. Good documentation of technical decisions.",
        },
        {
          id: "67497910ee257cea5ae0f473",
          name: "Leadership",
          rating: 4,
          comment:
            "Took initiative in mentoring junior developers and leading technical discussions.",
        },
        {
          id: "67497910ee257cea5ae0f476",
          name: "Innovation",
          rating: 4,
          comment:
            "Brought innovative solutions to improve user experience and performance.",
        },
      ],
      areasOfDevelopment: [
        "Consider more edge case handling in error scenarios",
        "Could improve test coverage for complex components",
        "Opportunity to contribute more to architectural decisions",
      ],
      recognition:
        "Outstanding work on the dashboard implementation. Your attention to detail and technical expertise have significantly improved our product quality.",
      qualitativeFeedback:
        "Sarah has been an exceptional team member throughout this project. Her technical expertise, combined with strong communication skills, has made her a valuable asset to the team. The dashboard implementation exceeded our expectations in terms of both functionality and performance. She has also been proactive in mentoring junior developers and contributing to team knowledge sharing.",
    },
    {
      id: "674c134607d187d9941efb89",
      createdAt: 1733038918537,
      updatedAt: 1733038918537,
      type: "PEER_TO_PEER" as FeedbackType,
      milestoneId: "67468ef575c08e9d1a137ea2",
      projectId: "67468ef575c08e9d1a137ea1",
      giver: {
        userId: "672b4378583e86b84cbd51c3",
        userType: "TALENT",
      },
      receiver: {
        userId: "672b40c3583e86b84cbd50c3",
        userType: "TALENT",
      },
      overallScore: 4.0,
      isKudos: false,
      isWow: true,
      competencies: [
        {
          id: "67497910ee257cea5ae0f466",
          name: "Technical Excellence",
          rating: 4,
          comment:
            "Strong technical implementation of real-time features. Good use of WebSocket integration.",
        },
        {
          id: "67497910ee257cea5ae0f469",
          name: "Code Quality",
          rating: 4,
          comment: "Clean and maintainable code. Good separation of concerns.",
        },
        {
          id: "67497910ee257cea5ae0f46c",
          name: "Problem Solving",
          rating: 4,
          comment:
            "Effective in debugging complex real-time synchronization issues.",
        },
        {
          id: "67497910ee257cea5ae0f46f",
          name: "Communication",
          rating: 4,
          comment:
            "Clear and concise in explaining technical concepts to the team.",
        },
        {
          id: "67497910ee257cea5ae0f475",
          name: "Leadership",
          rating: 4,
          comment: "Good collaboration with backend team on API design.",
        },
        {
          id: "67497910ee257cea5ae0f478",
          name: "Innovation",
          rating: 4,
          comment:
            "Creative approach to handling real-time updates and state management.",
        },
      ],
      recognition:
        "Great work on the real-time collaboration features! The implementation is solid and user-friendly.",
      qualitativeFeedback:
        "Sarah has been a great collaborator on the real-time features implementation. Her technical expertise and attention to detail have been invaluable. She's always willing to help team members and shares knowledge effectively. The way she handled the WebSocket integration and state management was particularly impressive.",
    },
  ],
  feedbacksGiven: [
    {
      id: "674ea659faf6e23de9eb397e",
      createdAt: 1733207641935,
      updatedAt: 1733207641935,
      type: "SELF" as FeedbackType,
      milestoneId: "674d540807d187d9941efbdd",
      projectId: "674d540807d187d9941efbdc",
      giver: {
        userId: "67078a36ab23e90ffd91a191",
        userType: "TALENT",
      },
      receiver: {
        userId: "67078a36ab23e90ffd91a191",
        userType: "TALENT",
      },
      overallScore: 4.0,
      isKudos: false,
      isWow: false,
      competencies: [
        {
          id: "q1_collaboration",
          name: "Collaboration",
          rating: 4,
          comment:
            "I've been actively participating in code reviews and team discussions. I could improve by initiating more knowledge sharing sessions.",
        },
        {
          id: "q2_communication",
          name: "Communication",
          rating: 4,
          comment:
            "Clear in technical discussions and documentation. Need to improve in providing more detailed status updates.",
        },
        {
          id: "q3_leadership",
          name: "Leadership",
          rating: 3.5,
          comment:
            "Good at mentoring junior developers. Could take more initiative in driving technical decisions.",
        },
        {
          id: "q4_ownership",
          name: "Ownership",
          rating: 4.5,
          comment:
            "Strong ownership of assigned tasks and features. Proactive in identifying and solving issues.",
        },
        {
          id: "q5_analyticalThinking",
          name: "Analytical Thinking",
          rating: 4,
          comment:
            "Good at breaking down complex problems. Could improve in considering more edge cases upfront.",
        },
        {
          id: "q6_innovativeThinking",
          name: "Innovative Thinking",
          rating: 4,
          comment:
            "Creative in solving technical challenges. Need to explore more modern approaches and tools.",
        },
      ],
      qualitativeFeedback:
        "I've made good progress in my role as a Senior Frontend Developer. My technical skills and problem-solving abilities have been strong points. I've been effective in mentoring junior developers and contributing to team discussions. Areas for improvement include taking more initiative in architectural decisions and improving test coverage. I plan to focus on these areas in the coming months while maintaining my current strengths in code quality and technical implementation.",
    },
  ],
  meetingAttendance: [
    {
      id: "6840a400890577e1df755a77",
      metadata: {
        userId: "67078a36ab23e90ffd91a191",
        meetingId:
          "MSo5ZWU0YmU4Ni1iZTM4LTRjZTYtYjljOS0wZTUxNmI5NzkzYTcqMCoqMTk6bWVldGluZ19aVEU1WVdWaFlXSXRZV1ZrWmkwME9UYzVMV0V4WXpBdE9UYzNNemM1TURNME9UVXpAdGhyZWFkLnYy",
        attendance: [
          {
            reportId: "376f479a-9a63-4de4-b342-e7df0ad788ac",
            attendanceIntervals: [
              {
                joinDateTime: "2024-03-01T10:00:00.000Z",
                leaveDateTime: "2024-03-01T11:30:00.000Z",
                durationInSeconds: 5400,
              },
            ],
          },
        ],
        projectId: "673f3c26fc73710771bfe03d",
        meetingDate: "2024-03-01",
        meetingType: "Sprint Planning",
        msUserId: "611f1da7-78be-4484-8c60-b656e9068d67",
        createdAt: { $numberLong: "1709280000000" },
        updatedAt: { $numberLong: "1709280000000" },
      },
      createdAt: { $numberLong: "1709280000000" },
      isDeleted: false,
      timestamp: { $date: "2024-03-01T10:00:00.000Z" },
      updatedAt: { $numberLong: "1709280000000" },
    },
    {
      id: "6840a400890577e1df755a78",
      metadata: {
        userId: "67078a36ab23e90ffd91a191",
        meetingId:
          "MSo5ZWU0YmU4Ni1iZTM4LTRjZTYtYjljOS0wZTUxNmI5NzkzYTcqMCoqMTk6bWVldGluZ19aVEU1WVdWaFlXSXRZV1ZrWmkwME9UYzVMV0V4WXpBdE9UYzNNemM1TURNME9UVXpAdGhyZWFkLnYy",
        attendance: [
          {
            reportId: "376f479a-9a63-4de4-b342-e7df0ad788ad",
            attendanceIntervals: [
              {
                joinDateTime: "2024-03-08T14:00:00.000Z",
                leaveDateTime: "2024-03-08T15:00:00.000Z",
                durationInSeconds: 3600,
              },
            ],
          },
        ],
        projectId: "673f3c26fc73710771bfe03d",
        meetingDate: "2024-03-08",
        meetingType: "Code Review",
        msUserId: "611f1da7-78be-4484-8c60-b656e9068d67",
        createdAt: { $numberLong: "1709884800000" },
        updatedAt: { $numberLong: "1709884800000" },
      },
      createdAt: { $numberLong: "1709884800000" },
      isDeleted: false,
      timestamp: { $date: "2024-03-08T14:00:00.000Z" },
      updatedAt: { $numberLong: "1709884800000" },
    },
    {
      id: "6840a400890577e1df755a79",
      metadata: {
        userId: "67078a36ab23e90ffd91a191",
        meetingId:
          "MSo5ZWU0YmU4Ni1iZTM4LTRjZTYtYjljOS0wZTUxNmI5NzkzYTcqMCoqMTk6bWVldGluZ19aVEU1WVdWaFlXSXRZV1ZrWmkwME9UYzVMV0V4WXpBdE9UYzNNemM1TURNME9UVXpAdGhyZWFkLnYy",
        attendance: [
          {
            reportId: "376f479a-9a63-4de4-b342-e7df0ad788ae",
            attendanceIntervals: [
              {
                joinDateTime: "2024-03-15T11:00:00.000Z",
                leaveDateTime: "2024-03-15T12:00:00.000Z",
                durationInSeconds: 3600,
              },
            ],
          },
        ],
        projectId: "673f3c26fc73710771bfe03d",
        meetingDate: "2024-03-15",
        meetingType: "Team Sync",
        msUserId: "611f1da7-78be-4484-8c60-b656e9068d67",
        createdAt: { $numberLong: "1710489600000" },
        updatedAt: { $numberLong: "1710489600000" },
      },
      createdAt: { $numberLong: "1710489600000" },
      isDeleted: false,
      timestamp: { $date: "2024-03-15T11:00:00.000Z" },
      updatedAt: { $numberLong: "1710489600000" },
    },
    {
      id: "6840a400890577e1df755a80",
      metadata: {
        userId: "67078a36ab23e90ffd91a191",
        meetingId:
          "MSo5ZWU0YmU4Ni1iZTM4LTRjZTYtYjljOS0wZTUxNmI5NzkzYTcqMCoqMTk6bWVldGluZ19aVEU1WVdWaFlXSXRZV1ZrWmkwME9UYzVMV0V4WXpBdE9UYzNNemM1TURNME9UVXpAdGhyZWFkLnYy",
        attendance: [
          {
            reportId: "376f479a-9a63-4de4-b342-e7df0ad788af",
            attendanceIntervals: [
              {
                joinDateTime: "2024-03-22T15:00:00.000Z",
                leaveDateTime: "2024-03-22T16:30:00.000Z",
                durationInSeconds: 5400,
              },
            ],
          },
        ],
        projectId: "673f3c26fc73710771bfe03d",
        meetingDate: "2024-03-22",
        meetingType: "Architecture Review",
        msUserId: "611f1da7-78be-4484-8c60-b656e9068d67",
        createdAt: { $numberLong: "1711094400000" },
        updatedAt: { $numberLong: "1711094400000" },
      },
      createdAt: { $numberLong: "1711094400000" },
      isDeleted: false,
      timestamp: { $date: "2024-03-22T15:00:00.000Z" },
      updatedAt: { $numberLong: "1711094400000" },
    },
  ],
};

const ProjectTeamMember = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  // Modal state
  const [feedbackModalType, setFeedbackModalType] = useState<
    null | "received" | "given"
  >(null);
  const openReceived = () => setFeedbackModalType("received");
  const openGiven = () => setFeedbackModalType("given");
  const closeModal = () => setFeedbackModalType(null);

  const backToProjectTeam = () => {
    if (!projectId)
      throw new Error("Project ID is required to view project team");
    navigate(routes.projectDetails.generate(projectId));
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "approved":
      case "merged":
        return "bg-green-100 text-green-800";
      case "in progress":
      case "in review":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "absent":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getFeedbackTypeColor = (type: FeedbackType) => {
    switch (type) {
      case "SELF":
        return "bg-purple-100 text-purple-800";
      case "PEER_TO_PEER":
        return "bg-blue-100 text-blue-800";
      case "MANAGER_TO_PEER":
        return "bg-green-100 text-green-800";
      case "MANAGER_TO_TEAM":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getMilestoneTitle = (milestoneId: string) => {
    const milestone = mockTalentData.milestones.find(
      (m) => m.id === milestoneId
    );
    return milestone?.title || "Unknown Milestone";
  };

  const renderFeedbackSummary = (feedback: Feedback) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between w-full">
      <div className="flex items-center gap-2">
        <Badge className={getFeedbackTypeColor(feedback.type)}>
          {feedback.type.replace(/_/g, " ")}
        </Badge>
        {feedback.isKudos && (
          <Badge className="bg-yellow-100 text-yellow-800">
            <ThumbsUp className="w-3 h-3 mr-1" />
            Kudos
          </Badge>
        )}
        {feedback.isWow && (
          <Badge className="bg-purple-100 text-purple-800">
            <Award className="w-3 h-3 mr-1" />
            Wow
          </Badge>
        )}
      </div>
      <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm text-gray-600">
        <span>
          {feedback.giver.userType === "CLIENT" ? "Client" : "Team Member"}
        </span>
        <span>{new Date(feedback.createdAt).toLocaleDateString()}</span>
        <span>
          Score: <span className="font-semibold">{feedback.overallScore}</span>
        </span>
      </div>
    </div>
  );

  const renderFeedbackCollapsible = (feedbacks: Feedback[]) => (
    <InnerAccordion type="multiple" className="space-y-2">
      {feedbacks.map((feedback) => (
        <InnerAccordionItem
          key={feedback.id}
          value={feedback.id}
          className="bg-gray-50 rounded-lg border-none shadow-sm"
        >
          <InnerAccordionTrigger className="px-4 py-2 hover:no-underline">
            {renderFeedbackSummary(feedback)}
          </InnerAccordionTrigger>
          <InnerAccordionContent className="px-4 pb-4">
            {renderFeedback(feedback)}
          </InnerAccordionContent>
        </InnerAccordionItem>
      ))}
    </InnerAccordion>
  );

  const renderFeedback = (feedback: Feedback) => (
    <div key={feedback.id} className="p-4 bg-gray-50 rounded-lg">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-semibold">
            {feedback.giver.userType === "CLIENT" ? "Client" : "Team Member"}
          </p>
          <p className="text-sm text-gray-600">
            {new Date(feedback.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={getFeedbackTypeColor(feedback.type)}>
            {feedback.type.replace(/_/g, " ")}
          </Badge>
          {feedback.isKudos && (
            <Badge className="bg-yellow-100 text-yellow-800">
              <ThumbsUp className="w-3 h-3 mr-1" />
              Kudos
            </Badge>
          )}
          {feedback.isWow && (
            <Badge className="bg-purple-100 text-purple-800">
              <Award className="w-3 h-3 mr-1" />
              Wow
            </Badge>
          )}
        </div>
      </div>
      <div className="mb-3">
        <Badge className="bg-blue-100 text-blue-800 mb-2">
          {getMilestoneTitle(feedback.milestoneId)}
        </Badge>
        {feedback.recognition && (
          <p className="text-gray-700 mt-2 italic">"{feedback.recognition}"</p>
        )}
        {feedback.qualitativeFeedback && (
          <p className="text-gray-700 mt-2">{feedback.qualitativeFeedback}</p>
        )}
      </div>
      <div className="space-y-3">
        {feedback.competencies.map((competency: Competency, index: number) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">{competency.name}</p>
              <div className="flex items-center gap-1">
                <Star
                  className="text-yellow-400"
                  size={14}
                  fill="currentColor"
                />
                <span className="text-sm font-medium">
                  {competency.rating}/5
                </span>
              </div>
            </div>
            <Progress value={(competency.rating / 5) * 100} className="h-2" />
            {competency.comment && (
              <p className="text-sm text-gray-600 mt-1">{competency.comment}</p>
            )}
          </div>
        ))}
      </div>
      {feedback.areasOfDevelopment &&
        feedback.areasOfDevelopment.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Areas of Development</p>
            <div className="flex flex-wrap gap-2">
              {feedback.areasOfDevelopment.map(
                (area: string, index: number) => (
                  <Badge key={index} className="bg-gray-100 text-gray-800">
                    {area}
                  </Badge>
                )
              )}
            </div>
          </div>
        )}
    </div>
  );

  const renderMeetingAttendance = (meeting: MeetingAttendance) => {
    const attendance = meeting.metadata.attendance[0];
    const totalDuration = attendance.attendanceIntervals.reduce(
      (acc, interval) => acc + interval.durationInSeconds,
      0
    );
    const durationInMinutes = Math.round(totalDuration / 60);
    const status = durationInMinutes > 30 ? "Present" : "Absent";
    const statusColor = getStatusColor(status);

    return (
      <Card
        key={meeting.id}
        className="p-0 bg-white border border-gray-100 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <Calendar className="text-orange-600" size={18} />
            <span className="font-medium text-base">
              {meeting.metadata.meetingType}
            </span>
            <span className="text-gray-500 text-sm">
              {new Date(meeting.metadata.meetingDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge className={statusColor + " cursor-help"}>
                    {status}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  {status === "Present"
                    ? "Attended for more than 30 minutes."
                    : "Attended for 30 minutes or less."}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <span className="flex items-center gap-1 text-gray-700 text-sm">
              <Clock className="w-4 h-4 text-gray-400" />
              {durationInMinutes} min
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
            {attendance.attendanceIntervals.map((interval, index) => {
              const joinTime = new Date(
                interval.joinDateTime
              ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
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

  const renderTask = (task: ProjectTask) => {
    const createdDate = new Date(task.taskCreatedDateTime).toLocaleDateString();
    const completedDate = task.completedDateTime
      ? new Date(task.completedDateTime).toLocaleDateString()
      : null;
    const dueDate = task.dueDateTime
      ? new Date(task.dueDateTime).toLocaleDateString()
      : null;

    return (
      <div
        key={task.id}
        className="flex flex-col md:flex-row md:items-center justify-between p-3 bg-gray-50 rounded-lg gap-2"
      >
        <div className="flex-1">
          <p className="font-semibold mb-1">{task.taskTitle}</p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span>Created: {createdDate}</span>
            {dueDate && <span>Due: {dueDate}</span>}
            {completedDate && <span>Completed: {completedDate}</span>}
          </div>
        </div>
        <div className="flex flex-col items-end min-w-[120px]">
          {task.taskPercentComplete === 100 ? (
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle className="w-3 h-3 mr-1" />
              Completed
            </Badge>
          ) : (
            <>
              <span className="text-xs text-gray-500 mb-1">
                {task.taskPercentComplete}% complete
              </span>
              <Progress value={task.taskPercentComplete} className="h-2 w-24" />
            </>
          )}
        </div>
      </div>
    );
  };

  // Feedback summary stats
  const receivedCount = mockTalentData.feedbacksReceived.length;
  const givenCount = mockTalentData.feedbacksGiven.length;
  const avgReceived = receivedCount
    ? (
        mockTalentData.feedbacksReceived.reduce(
          (acc, f) => acc + f.overallScore,
          0
        ) / receivedCount
      ).toFixed(2)
    : "-";
  const avgGiven = givenCount
    ? (
        mockTalentData.feedbacksGiven.reduce(
          (acc, f) => acc + f.overallScore,
          0
        ) / givenCount
      ).toFixed(2)
    : "-";

  // Task stats
  const totalTasks = mockTalentData.tasks.length;
  const completedTasks = mockTalentData.tasks.filter(
    (t) => t.taskPercentComplete === 100
  ).length;
  const avgTaskCompletion = totalTasks
    ? Math.round(
        mockTalentData.tasks.reduce(
          (acc, t) => acc + t.taskPercentComplete,
          0
        ) / totalTasks
      )
    : 0;

  // Attendance stats
  const totalMeetings = mockTalentData.meetingAttendance.length;
  const avgAttendanceDuration = totalMeetings
    ? Math.round(
        mockTalentData.meetingAttendance.reduce((acc, m) => {
          const intervals = m.metadata.attendance[0]?.attendanceIntervals || [];
          return (
            acc +
            intervals.reduce((sum, i) => sum + i.durationInSeconds, 0) / 60
          );
        }, 0) / totalMeetings
      )
    : 0;

  return (
    <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
      <div className="py-8 flex flex-col gap-6 w-full max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">{mockTalentData.projectName}</h1>
            <p className="text-gray-600">
              Project ID: {mockTalentData.projectId}
            </p>
          </div>
          <div className="flex flex-col gap-2 items-end min-w-[220px]">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="text-green-600" size={18} />
              <span>
                Tasks: <span className="font-semibold">{totalTasks}</span>
              </span>
              <span>
                Completed:{" "}
                <span className="font-semibold">{completedTasks}</span>
              </span>
              <span>
                Avg: <span className="font-semibold">{avgTaskCompletion}%</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Calendar className="text-orange-600" size={18} />
              <span>
                Meetings: <span className="font-semibold">{totalMeetings}</span>
              </span>
              <span>
                Avg Duration:{" "}
                <span className="font-semibold">
                  {avgAttendanceDuration} min
                </span>
              </span>
            </div>
          </div>
          <TextButton
            text="Back to Team"
            icon={<ChevronLeft size={16} />}
            onClick={backToProjectTeam}
          />
        </div>

        <div>
          <TalentProfileHeader
            name={mockTalentData.talentInfo.name}
            email={mockTalentData.talentInfo.email}
            imageUri={mockTalentData.talentInfo.avatar}
            role={mockTalentData.talentInfo.role}
            dateAdded={mockTalentData.talentInfo.joinDate}
          />
        </div>

        {/* Feedbacks Card (merged) */}
        <Card className="overflow-hidden border-none bg-white">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h2 className="text-lg text-grey-heading font-bold">
                  Feedbacks
                </h2>
                <div className="flex gap-4 mt-1 text-sm text-gray-600">
                  <span>
                    Received:{" "}
                    <span className="font-bold text-gray-900">
                      {receivedCount}
                    </span>{" "}
                    (Avg: {avgReceived})
                  </span>
                  <span>
                    Given:{" "}
                    <span className="font-bold text-gray-900">
                      {givenCount}
                    </span>{" "}
                    (Avg: {avgGiven})
                  </span>
                </div>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <TextButton
                  text="Received"
                  icon={<MessageSquare className="w-4 h-4" />}
                  onClick={openReceived}
                  iconPosition="left"
                  className="text-blue-700 font-medium"
                />
                <TextButton
                  text="Given"
                  icon={<Send className="w-4 h-4" />}
                  onClick={openGiven}
                  iconPosition="left"
                  className="text-green-700 font-medium"
                />
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Feedback Modal */}
        <Dialog open={!!feedbackModalType} onOpenChange={closeModal}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {feedbackModalType === "received"
                  ? "Feedbacks Received"
                  : "Feedbacks Given"}
              </DialogTitle>
            </DialogHeader>
            <div className="overflow-y-auto max-h-[60vh] mt-2">
              {feedbackModalType === "received" &&
                renderFeedbackCollapsible(mockTalentData.feedbacksReceived)}
              {feedbackModalType === "given" &&
                renderFeedbackCollapsible(mockTalentData.feedbacksGiven)}
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <SecondaryButton onClick={closeModal}>Close</SecondaryButton>
            </div>
          </DialogContent>
        </Dialog>

        {/* Task Planner and Attendance below feedbacks */}
        <Accordion type="single" collapsible className="space-y-4 w-full">
          <AccordionItem
            value="task-planner"
            className="border-0 bg-white rounded-lg shadow-sm w-full"
          >
            <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
              <div className="flex flex-col w-full">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-lg text-grey-heading font-bold">
                    Task Planner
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
                    Tasks: <span className="font-bold">{totalTasks}</span>
                  </span>
                  <span className="font-normal">
                    Completed:{" "}
                    <span className="font-bold">{completedTasks}</span>
                  </span>
                  <span className="font-normal">
                    Avg: <span className="font-bold">{avgTaskCompletion}%</span>
                  </span>
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-4">
                {mockTalentData.tasks.map(renderTask)}
              </div>
            </AccordionContent>
          </AccordionItem>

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
                      {avgAttendanceDuration} min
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
              {mockTalentData.meetingAttendance.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  No meeting attendance data available.
                </div>
              ) : (
                <div className="space-y-4">
                  {mockTalentData.meetingAttendance.map(
                    renderMeetingAttendance
                  )}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default ProjectTeamMember;
