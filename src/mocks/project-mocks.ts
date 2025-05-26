import {
  Project,
  // Milestone,
  // TeamMember,
  // PullRequest,
  // LLMAnalysis,
  // ScrumMeeting,
} from "@/constraints/types/project-types";

// Static LLM Analysis data
// const mockLLMAnalysis: LLMAnalysis = {
//   timestamp: { $date: "2025-03-31T10:17:36.000Z" },
//   metadata: {
//     analysed_at: "2025-03-31T10:17:36Z",
//     llm_metrics: [
//       { bestValue: false, metric: "bugs", value: "2" },
//       { bestValue: false, metric: "code_smells", value: "7" },
//       { bestValue: false, metric: "reliability_rating", value: "2.0" },
//       { bestValue: true, metric: "security_rating", value: "1.0" },
//       { bestValue: false, metric: "maintainability_rating", value: "3.0" },
//       {
//         metric: "maintainability_issues",
//         value:
//           '{"total": 5, "HIGH": 1, "MEDIUM": 2, "LOW": 2, "INFO": 0, "BLOCKER": 0}',
//       },
//       {
//         metric: "reliability_issues",
//         value:
//           '{"total": 2, "HIGH": 0, "MEDIUM": 2, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
//       },
//       {
//         metric: "security_issues",
//         value:
//           '{"total": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
//       },
//     ],
//     llm_summary: {
//       estimated_effort_to_review: 4,
//       key_issues_to_review: [
//         {
//           end_line: 95,
//           issue_content:
//             "Ensure robust handling for all potential edge cases while interacting with database operations, such as invalid schemas or failed connections.",
//           issue_header: "Error Handling",
//           relevant_file: "app/database/core_data.py",
//           start_line: 66,
//         },
//         {
//           end_line: 16,
//           issue_content:
//             "Verify proper sanitization and validation of user input received via the query endpoint to prevent erroneous behavior or security breaches.",
//           issue_header: "User Input Validation",
//           relevant_file: "app/controllers/query_controller.py",
//           start_line: 6,
//         },
//       ],
//       score: "85",
//       security_concerns: "No",
//     },
//     overall_summary:
//       "The code demonstrates strong security and minimal vulnerabilities, with no major security issues detected. However, maintainability and reliability need improvement due to multiple code smells, bugs, and maintainability concerns. While functional, addressing these issues will enhance the code's long-term stability, readability, and performance.",
//   },
// };

// Static milestone data for project-1
// const staticMilestones: Record<string, Milestone[]> = {
//   "proj-1": [
//     {
//       id: "proj-1-milestone-1",
//       name: "Requirements Gathering & Analysis",
//       description:
//         "Define project scope, gather user requirements, and create initial specifications.",
//       status: "Completed",
//       dueDate: "2025-04-14T00:00:00.000Z",
//       completedMembers: [
//         {
//           id: "proj-1-team-1",
//           name: "Sarah Johnson",
//           completedAt: "2025-03-31T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-2",
//           name: "Michael Chen",
//           completedAt: "2025-03-30T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-3",
//           name: "Priya Patel",
//           completedAt: "2025-03-29T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-4",
//           name: "David Rodriguez",
//           completedAt: "2025-04-01T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-5",
//           name: "Emily Wilson",
//           completedAt: "2025-03-28T00:00:00.000Z",
//         },
//       ],
//       pendingMembers: [],
//       submissions: [
//         {
//           id: "proj-1-milestone-1-submission-0",
//           // title: "Requirements Documentation",
//           submittedBy: "Sarah Johnson",
//           submittedAt: "2025-03-31T00:00:00.000Z",
//           description:
//             "Comprehensive documentation of user requirements, use cases, and initial system architecture.",
//           // pdfUrl: "https://example.com/submissions/proj-1-1-0.pdf",
//           externalUrl: "https://github.com/org/proj-1/milestone/1",
//         },
//       ],
//     },
//     {
//       id: "proj-1-milestone-2",
//       name: "Design & Architecture",
//       description:
//         "Create detailed system architecture, database schema, and UI/UX designs.",
//       status: "In Review",
//       dueDate: "2025-04-28T00:00:00.000Z",
//       completedMembers: [
//         {
//           id: "proj-1-team-1",
//           name: "Sarah Johnson",
//           completedAt: "2025-04-25T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-2",
//           name: "Michael Chen",
//           completedAt: "2025-04-26T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-3",
//           name: "Priya Patel",
//           completedAt: "2025-04-27T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-4",
//           name: "David Rodriguez",
//           completedAt: "2025-04-24T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-5",
//           name: "Emily Wilson",
//           completedAt: "2025-04-23T00:00:00.000Z",
//         },
//       ],
//       pendingMembers: [],
//       submissions: [
//         {
//           id: "proj-1-milestone-2-submission-0",
//           title: "System Architecture Document",
//           submittedBy: "Michael Chen",
//           submittedAt: "2025-04-26T00:00:00.000Z",
//           description:
//             "Detailed system architecture including component diagrams, database schema, and API specifications.",
//           pdfUrl: "https://example.com/submissions/proj-1-2-0.pdf",
//           externalUrl: "https://github.com/org/proj-1/milestone/2",
//         },
//         {
//           id: "proj-1-milestone-2-submission-1",
//           title: "UI/UX Design Mockups",
//           submittedBy: "Emily Wilson",
//           submittedAt: "2025-04-23T00:00:00.000Z",
//           description:
//             "Complete set of UI/UX mockups for all application screens and user flows.",
//           pdfUrl: "https://example.com/submissions/proj-1-2-1.pdf",
//           externalUrl: undefined,
//         },
//       ],
//     },
//     {
//       id: "proj-1-milestone-3",
//       name: "Core Implementation",
//       description:
//         "Develop core system components, database integration, and basic functionality.",
//       status: "In Progress",
//       dueDate: "2025-05-12T00:00:00.000Z",
//       completedMembers: [
//         {
//           id: "proj-1-team-2",
//           name: "Michael Chen",
//           completedAt: "2025-05-05T00:00:00.000Z",
//         },
//         {
//           id: "proj-1-team-4",
//           name: "David Rodriguez",
//           completedAt: "2025-05-06T00:00:00.000Z",
//         },
//       ],
//       pendingMembers: [
//         {
//           id: "proj-1-team-1",
//           name: "Sarah Johnson",
//         },
//         {
//           id: "proj-1-team-3",
//           name: "Priya Patel",
//         },
//         {
//           id: "proj-1-team-5",
//           name: "Emily Wilson",
//         },
//       ],
//       submissions: [
//         {
//           id: "proj-1-milestone-3-submission-0",
//           title: "Database Implementation",
//           submittedBy: "Michael Chen",
//           submittedAt: "2025-05-05T00:00:00.000Z",
//           description:
//             "Implementation of database schema, migrations, and core data access layer.",
//           pdfUrl: "https://example.com/submissions/proj-1-3-0.pdf",
//           externalUrl: "https://github.com/org/proj-1/milestone/3/progress",
//         },
//         {
//           id: "proj-1-milestone-3-submission-1",
//           title: "API Endpoints Implementation",
//           submittedBy: "David Rodriguez",
//           submittedAt: "2025-05-06T00:00:00.000Z",
//           description:
//             "Implementation of core API endpoints with authentication and basic validation.",
//           pdfUrl: "https://example.com/submissions/proj-1-3-1.pdf",
//           externalUrl: "https://github.com/org/proj-1/milestone/3/api",
//         },
//       ],
//     },
//     {
//       id: "proj-1-milestone-4",
//       name: "Feature Implementation",
//       description:
//         "Implement all planned features, UI components, and integration with external services.",
//       status: "In Progress",
//       dueDate: "2025-05-26T00:00:00.000Z",
//       completedMembers: [
//         {
//           id: "proj-1-team-5",
//           name: "Emily Wilson",
//           completedAt: "2025-05-20T00:00:00.000Z",
//         },
//       ],
//       pendingMembers: [
//         {
//           id: "proj-1-team-1",
//           name: "Sarah Johnson",
//         },
//         {
//           id: "proj-1-team-2",
//           name: "Michael Chen",
//         },
//         {
//           id: "proj-1-team-3",
//           name: "Priya Patel",
//         },
//         {
//           id: "proj-1-team-4",
//           name: "David Rodriguez",
//         },
//       ],
//       submissions: [
//         {
//           id: "proj-1-milestone-4-submission-0",
//           title: "UI Components Implementation",
//           submittedBy: "Emily Wilson",
//           submittedAt: "2025-05-20T00:00:00.000Z",
//           description:
//             "Implementation of core UI components and responsive layouts based on the approved designs.",
//           pdfUrl: "https://example.com/submissions/proj-1-4-0.pdf",
//           externalUrl: "https://github.com/org/proj-1/milestone/4/ui",
//         },
//       ],
//     },
//     {
//       id: "proj-1-milestone-5",
//       name: "Testing & Deployment",
//       description:
//         "Comprehensive testing, bug fixes, and production deployment.",
//       status: "Not Started",
//       dueDate: "2025-06-09T00:00:00.000Z",
//       completedMembers: [],
//       pendingMembers: [
//         {
//           id: "proj-1-team-1",
//           name: "Sarah Johnson",
//         },
//         {
//           id: "proj-1-team-2",
//           name: "Michael Chen",
//         },
//         {
//           id: "proj-1-team-3",
//           name: "Priya Patel",
//         },
//         {
//           id: "proj-1-team-4",
//           name: "David Rodriguez",
//         },
//         {
//           id: "proj-1-team-5",
//           name: "Emily Wilson",
//         },
//       ],
//       submissions: [],
//     },
//   ],
// };

// Static team data
// const staticTeams: Record<string, TeamMember[]> = {
//   "proj-1": [
//     {
//       id: "proj-1-team-1",
//       name: "Sarah Johnson",
//       role: "Project Manager",
//       email: "sarah.johnson@example.com",
//       avatarUrl: "https://i.pravatar.cc/150?u=proj-1-0",
//     },
//     {
//       id: "proj-1-team-2",
//       name: "Michael Chen",
//       role: "Backend Developer",
//       email: "michael.chen@example.com",
//       avatarUrl: "https://i.pravatar.cc/150?u=proj-1-1",
//     },
//     {
//       id: "proj-1-team-3",
//       name: "Priya Patel",
//       role: "Frontend Developer",
//       email: "priya.patel@example.com",
//       avatarUrl: "https://i.pravatar.cc/150?u=proj-1-2",
//     },
//     {
//       id: "proj-1-team-4",
//       name: "David Rodriguez",
//       role: "DevOps Engineer",
//       email: "david.rodriguez@example.com",
//       avatarUrl: "https://i.pravatar.cc/150?u=proj-1-3",
//     },
//     {
//       id: "proj-1-team-5",
//       name: "Emily Wilson",
//       role: "UI/UX Designer",
//       email: "emily.wilson@example.com",
//       avatarUrl: "https://i.pravatar.cc/150?u=proj-1-4",
//     },
//   ],
// };

// Static pull request data
// const staticPullRequests: Record<string, PullRequest[]> = {
//   "proj-1": [
//     {
//       id: "proj-1-pr-open-1",
//       title: "Feature: Implement new authentication flow",
//       number: 1,
//       url: "https://github.com/org/proj-1/pull/1",
//       createdAt: "2025-03-30T00:00:00.000Z",
//       status: "Open",
//       author: "Michael Chen",
//       llmAnalysis: mockLLMAnalysis,
//     },
//     {
//       id: "proj-1-pr-open-2",
//       title: "Feature: Implement new dashboard component",
//       number: 2,
//       url: "https://github.com/org/proj-1/pull/2",
//       createdAt: "2025-03-29T00:00:00.000Z",
//       status: "Open",
//       author: "Priya Patel",
//       llmAnalysis: undefined,
//     },
//     {
//       id: "proj-1-pr-closed-1",
//       title: "Fix: Resolve API integration issues",
//       number: 3,
//       url: "https://github.com/org/proj-1/pull/3",
//       createdAt: "2025-03-28T00:00:00.000Z",
//       status: "Merged",
//       author: "David Rodriguez",
//       llmAnalysis: mockLLMAnalysis,
//     },
//     {
//       id: "proj-1-pr-closed-2",
//       title: "Fix: Update styling for mobile view",
//       number: 4,
//       url: "https://github.com/org/proj-1/pull/4",
//       createdAt: "2025-03-27T00:00:00.000Z",
//       status: "Closed",
//       author: "Emily Wilson",
//       llmAnalysis: undefined,
//     },
//   ],
// };

// Static scrum meeting data
// const staticScrumMeetings: Record<string, ScrumMeeting[]> = {
//   "proj-1": [
//     {
//       id: "proj-1-scrum-1",
//       title: "Daily Scrum Meeting",
//       date: "2025-03-31",
//       startTime: "09:00",
//       endTime: "09:15",
//       type: "Scrum",
//       participants: [
//         { name: "Sarah Johnson" },
//         { name: "Michael Chen" },
//         { name: "Priya Patel", email: "priya.patel@example.com" },
//         { name: "David Rodriguez" },
//         { name: "Emily Wilson" },
//       ],
//       summary:
//         "The team discussed progress on current sprint tasks, identified blockers, and planned work for the day. Key focus areas include completing the authentication flow and fixing API integration issues.",
//       actionItems: [
//         { text: "David will check the API integration issue today." },
//         {
//           text: "Priya will complete the AuthFlow UI development by the first half of today.",
//         },
//         {
//           text: "Michael will have a call with Sarah after the scrum to review the schema changes.",
//         },
//       ],
//     },
//     {
//       id: "proj-1-scrum-2",
//       title: "Daily Scrum Meeting",
//       date: "2025-03-30",
//       startTime: "09:00",
//       endTime: "09:15",
//       type: "Scrum",
//       participants: [
//         { name: "Sarah Johnson" },
//         { name: "Michael Chen" },
//         { name: "Priya Patel", email: "priya.patel@example.com" },
//         { name: "Emily Wilson" },
//       ],
//       summary:
//         "The team reviewed yesterday's progress and discussed upcoming tasks. Several issues with the API integration were identified and assigned for resolution.",
//       actionItems: [
//         { text: "Michael will fix the authentication API issues by EOD." },
//         {
//           text: "Emily will complete the dashboard UI components.",
//         },
//         {
//           text: "Priya will prepare test cases for the new features.",
//         },
//       ],
//     },
//   ],
// };

// Find project by ID from mock data
// export const findProjectById = (projectId: string): Project | null => {
//   const project = mockProjects.find((p) => p.id === projectId);

//   if (project) {
//     // Return project with static data
//     return {
//       ...project,
//       milestones: staticMilestones[projectId] || [],
//       team: staticTeams[projectId] || [],
//       pullRequests: staticPullRequests[projectId] || [],
//       scrumMeetings: staticScrumMeetings[projectId] || [],
//     };
//   }

//   return null;
// };

// Mock data for projects (copied from the projects page)
export const mockProjects: Project[] = Array.from({ length: 20 }, (_, i) => ({
  id: `proj-${i + 1}`,
  name: `Project ${i + 1}`,
  description: `This is a description for Project ${i + 1}. It contains details about the project scope and objectives.`,
  primaryStatus:
    i % 4 === 0
      ? "Completed"
      : i % 4 === 1
        ? "Active"
        : i % 4 === 2
          ? "On Hold"
          : "Ongoing",
  secondaryStatus:
    i % 3 === 0 ? "Sign NDA" : i % 3 === 1 ? "Milestone" : "Sign Requested",
  currentMilestone: i % 4 === 3 ? (Math.floor(i / 2) % 5) + 1 : undefined,
  totalMilestones: 5,
  githubRepo: `github.com/org/project-${i + 1}`,
  openPRs: Math.floor(Math.random() * 10),
  closedPRs: Math.floor(Math.random() * 30) + 5,
  teamSize: Math.floor(Math.random() * 8) + 3,
  createdAt: new Date(
    Date.now() - Math.floor(Math.random() * 10000000000)
  ).toISOString(),
  updatedAt: new Date(
    Date.now() - Math.floor(Math.random() * 1000000000)
  ).toISOString(),
}));

export const mockProject = {
  data: {
    project_id: "proj-1",
    name: "Project 1",
    description: "A real project description",
    status: {
      nda_signed: true,
      secondary_status: "SIGN_CONTRACT",
      project_status: "DRAFT",
    },
    github: {
      repository: "github.com/org/project-1",
      branch: "main",
    },
    team: {
      size: 5,
      members: [],
    },
    pull_requests: {
      total: 10,
      open: 2,
      closed: 8,
      merged: 5,
    },
    timeline: {
      created_at: 1710000000,
      updated_at: 1711000000,
    },
    milestones_progress: {
      completed_milestones: 2,
      total_milestones: 5,
    },
    milestones_overview: [
      {
        milestone_id: "m1",
        name: "Design",
        description: "Design phase",
        seq: 1,
        status: "Completed",
        start_date: 1710000000,
        end_date: 1710100000,
        team_members: [],
        submissions: [],
      },
    ],
  },
};

export const mockProjectTeam = {
  project_id: "67220e9db2f3469fd917186d",
  members: [
    {
      user_id: "64e373744556ff69c1e31be5",
      email: "test1@gmail.com",
      name: "test1",
      image_uri: "https://example.com/test1.jpg",
      role: "Developer",
      skills: ["6486a65e34730cac6a48042b"],
      tools: ["6486a6c33cf46b7a02d8bde2"],
    },
    {
      user_id: "64e3774eddb6aade15392441",
      email: "test2@gmail.com",
      name: "test2",
      image_uri: "https://example.com/test2.jpg",
      role: "Developer",
      skills: [".NET Framework", "C#"],
      tools: ["Visual Studio", "SQL Server"],
    },
    {
      user_id: "64e3794eddb6aade15392442",
      email: "test3@gmail.com",
      name: "test3",
      image_uri: "https://example.com/test3.jpg",
      role: "Developer",
      skills: [".NET Framework", "C#"],
      tools: ["Visual Studio", "SQL Server"],
    },
  ],
  is_deleted: false,
};
