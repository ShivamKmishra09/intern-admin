import {
  Project,
  Milestone,
  TeamMember,
  PullRequest,
  LLMAnalysis,
  ScrumMeeting,
  MilestoneSubmission,
} from "@/constraints/types/project-types";

// Mock data generator functions
const generateMockMilestones = (
  projectId: string,
  totalMilestones: number,
  currentMilestone?: number
): Milestone[] => {
  return Array.from({ length: totalMilestones }, (_, i) => {
    const milestoneNumber = i + 1;
    let status: "Completed" | "In Progress" | "Not Started";

    if (currentMilestone) {
      status =
        milestoneNumber < currentMilestone
          ? "Completed"
          : milestoneNumber === currentMilestone
            ? "In Progress"
            : "Not Started";
    } else {
      status =
        milestoneNumber <= Math.floor(totalMilestones / 2)
          ? "Completed"
          : milestoneNumber === Math.floor(totalMilestones / 2) + 1
            ? "In Progress"
            : "Not Started";
    }

    // Generate team members who completed the milestone
    const totalTeamMembers = 10;
    const completedMembersCount =
      status === "Completed"
        ? totalTeamMembers
        : status === "In Progress"
          ? Math.floor(Math.random() * 8) + 1
          : 0;

    const completedMembers = Array.from(
      { length: completedMembersCount },
      (_, j) => ({
        id: `${projectId}-team-${j + 1}`,
        name: `Team Member ${j + 1}`,
        completedAt: new Date(
          Date.now() - j * 24 * 60 * 60 * 1000
        ).toISOString(),
      })
    );

    const pendingMembers = Array.from(
      { length: totalTeamMembers - completedMembersCount },
      (_, j) => ({
        id: `${projectId}-team-${completedMembersCount + j + 1}`,
        name: `Team Member ${completedMembersCount + j + 1}`,
      })
    );

    // Generate submissions for the milestone
    const submissions: MilestoneSubmission[] = [];
    for (let j = 0; j < completedMembersCount; j++) {
      if (j % 2 === 0) {
        // Only some members submit additional materials
        submissions.push({
          id: `${projectId}-milestone-${milestoneNumber}-submission-${j}`,
          title: `Submission for Milestone ${milestoneNumber}`,
          submittedBy: `Team Member ${j + 1}`,
          submittedAt: new Date(
            Date.now() - j * 12 * 60 * 60 * 1000
          ).toISOString(),
          description:
            j % 3 === 0
              ? `Detailed notes and documentation for milestone ${milestoneNumber} completion.`
              : undefined,
          pdfUrl:
            j % 2 === 0
              ? `https://example.com/submissions/${projectId}-${milestoneNumber}-${j}.pdf`
              : undefined,
          externalUrl:
            j % 3 === 0
              ? `https://github.com/org/${projectId}/milestone/${milestoneNumber}`
              : undefined,
        });
      }
    }

    return {
      id: `${projectId}-milestone-${milestoneNumber}`,
      name: `Milestone ${milestoneNumber}`,
      description: `Description for Milestone ${milestoneNumber} of the project.`,
      status,
      dueDate: new Date(
        Date.now() + milestoneNumber * 14 * 24 * 60 * 60 * 1000
      ).toISOString(),
      completedMembers,
      pendingMembers,
      submissions,
    };
  });
};

const generateMockTeam = (
  projectId: string,
  teamSize: number
): TeamMember[] => {
  const roles = [
    "Developer",
    "Designer",
    "Product Manager",
    "QA Engineer",
    "DevOps Engineer",
  ];

  return Array.from({ length: teamSize }, (_, i) => ({
    id: `${projectId}-team-${i + 1}`,
    name: `Team Member ${i + 1}`,
    role: roles[i % roles.length],
    email: `member${i + 1}@example.com`,
    avatarUrl:
      i % 3 === 0 ? undefined : `https://i.pravatar.cc/150?u=${projectId}-${i}`,
  }));
};

const generateMockPullRequests = (
  projectId: string,
  openPRs: number,
  closedPRs: number
): PullRequest[] => {
  const mockLLMAnalysis: LLMAnalysis = {
    timestamp: { $date: "2025-03-31T10:17:36.000Z" },
    metadata: {
      analysed_at: "2025-03-31T10:17:36Z",
      llm_metrics: [
        { bestValue: false, metric: "bugs", value: "2" },
        { bestValue: false, metric: "code_smells", value: "7" },
        { bestValue: false, metric: "reliability_rating", value: "2.0" },
        { bestValue: true, metric: "security_rating", value: "1.0" },
        { bestValue: false, metric: "maintainability_rating", value: "3.0" },
        {
          metric: "maintainability_issues",
          value:
            '{"total": 5, "HIGH": 1, "MEDIUM": 2, "LOW": 2, "INFO": 0, "BLOCKER": 0}',
        },
        {
          metric: "reliability_issues",
          value:
            '{"total": 2, "HIGH": 0, "MEDIUM": 2, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
        },
        {
          metric: "security_issues",
          value:
            '{"total": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
        },
      ],
      llm_summary: {
        estimated_effort_to_review: 4,
        key_issues_to_review: [
          {
            end_line: 95,
            issue_content:
              "Ensure robust handling for all potential edge cases while interacting with database operations, such as invalid schemas or failed connections.",
            issue_header: "Error Handling",
            relevant_file: "app/database/core_data.py",
            start_line: 66,
          },
          {
            end_line: 16,
            issue_content:
              "Verify proper sanitization and validation of user input received via the query endpoint to prevent erroneous behavior or security breaches.",
            issue_header: "User Input Validation",
            relevant_file: "app/controllers/query_controller.py",
            start_line: 6,
          },
        ],
        score: "85",
        security_concerns: "No",
      },
      overall_summary:
        "The code demonstrates strong security and minimal vulnerabilities, with no major security issues detected. However, maintainability and reliability need improvement due to multiple code smells, bugs, and maintainability concerns. While functional, addressing these issues will enhance the code's long-term stability, readability, and performance.",
    },
  };

  const prs: PullRequest[] = [];

  // Open PRs
  for (let i = 0; i < openPRs; i++) {
    prs.push({
      id: `${projectId}-pr-open-${i + 1}`,
      title: `Feature: Implement new ${i % 2 === 0 ? "authentication flow" : "dashboard component"}`,
      number: i + 1,
      url: `https://github.com/org/${projectId}/pull/${i + 1}`,
      createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
      status: "Open",
      author: `Developer ${(i % 5) + 1}`,
      llmAnalysis: i % 3 === 0 ? mockLLMAnalysis : undefined,
    });
  }

  // Closed PRs
  for (let i = 0; i < closedPRs; i++) {
    prs.push({
      id: `${projectId}-pr-closed-${i + 1}`,
      title: `Fix: ${i % 2 === 0 ? "Resolve API integration issues" : "Update styling for mobile view"}`,
      number: openPRs + i + 1,
      url: `https://github.com/org/${projectId}/pull/${openPRs + i + 1}`,
      createdAt: new Date(
        Date.now() - (openPRs + i) * 24 * 60 * 60 * 1000
      ).toISOString(),
      status: i % 4 === 0 ? "Closed" : "Merged",
      author: `Developer ${((i + 2) % 5) + 1}`,
      llmAnalysis: i % 2 === 0 ? mockLLMAnalysis : undefined,
    });
  }

  return prs;
};

const generateMockScrumMeetings = (projectId: string): ScrumMeeting[] => {
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);

    return {
      id: `${projectId}-scrum-${i + 1}`,
      title: "Daily Scrum Meeting",
      date: date.toISOString().split("T")[0],
      startTime: "09:00",
      endTime: "09:15",
      participants: [
        { name: "Ayush Anand" },
        { name: "Bipasha Adhikari" },
        { name: "Khushi Tiwari", email: "khushi@example.com" },
        { name: "Nikshubha Goswami" },
        { name: "Praneeth Reddy Kolanu" },
      ],
      summary:
        "The team discussed progress on current sprint tasks, identified blockers, and planned work for the day. Key focus areas include completing the authentication flow and fixing API integration issues.",
      actionItems: [
        { text: "Vipasa will check the issue on QA today." },
        {
          text: "Supratik will complete the AuthFlow UI development by the first half of today.",
        },
        {
          text: "Saksham Anand will have a call with Anuj after the scrum to review the schema changes.",
        },
      ],
    };
  });
};

// Find project by ID from mock data
export const findProjectById = (projectId: string): Project | null => {
  const project = mockProjects.find((p) => p.id === projectId);

  if (project) {
    // Enrich with additional data
    return {
      ...project,
      milestones: generateMockMilestones(
        project.id,
        project.totalMilestones,
        project.currentMilestone
      ),
      team: generateMockTeam(project.id, project.teamSize),
      pullRequests: generateMockPullRequests(
        project.id,
        project.openPRs,
        project.closedPRs
      ),
      scrumMeetings: generateMockScrumMeetings(project.id),
    };
  }

  return null;
};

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
          : "Milestone",
  secondaryStatus:
    i % 3 === 0
      ? "High Priority"
      : i % 3 === 1
        ? "Medium Priority"
        : "Low Priority",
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
