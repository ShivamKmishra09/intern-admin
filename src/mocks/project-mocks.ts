import {
  MilestoneStatus,
  PullRequestStatus,
} from "@/constraints/enums/core-enums";
import {
  Project,
  Milestone,
  TeamMember,
  PullRequest,
  LLMAnalysis,
  // ScrumMeeting,
} from "@/constraints/types/project-types";

// Static LLM Analysis data
const mockLLMAnalysis: LLMAnalysis = {
  analysedAt: "2025-05-05T17:29:31+00:00",
  llmMetrics: [
    {
      metric: "ai_overall_score",
      value: "92",
    },
    {
      metric: "ai_effort_to_review",
      value: "1.0",
    },
    {
      metric: "ai_maintainability_rating",
      value: "2.0",
    },
    {
      metric: "ai_reliability_rating",
      value: "1.0",
    },
    {
      metric: "ai_security_rating",
      value: "1.0",
    },
    {
      metric: "ai_tests_status",
      value: "Missing",
    },
  ],
  llmSummary:
    "The code demonstrates exceptional quality with no detected bugs, vulnerabilities, or code smells. It achieves top ratings in security, reliability, and maintainability, showcasing robust design and adherence to best practices. Overall, the code is highly reliable, secure, and well-maintained, reflecting thorough development standards.",
  llmDetailedFindings:
    "The code demonstrates exceptional quality with no detected bugs, vulnerabilities, or code smells. It achieves top ratings in security, reliability, and maintainability, showcasing robust design and adherence to best practices. Overall, the code is highly reliable, secure, and well-maintained, reflecting thorough development standards.",
};
// Static milestone data for project-1
const staticMilestones: Record<string, Milestone[]> = {
  "proj-1": [
    {
      id: "proj-1-milestone-1",
      name: "Requirements Gathering & Analysis",
      description:
        "Define project scope, gather user requirements, and create initial specifications.",
      status: MilestoneStatus.CREATED,
      dueDate: 1750291200000,
      sequence: 5,
      startDate: 1750291200000,
      completedMembers: [
        {
          id: "proj-1-team-1",
          name: "Sarah Johnson",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-2",
          name: "Michael Chen",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-3",
          name: "Priya Patel",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-4",
          name: "David Rodriguez",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-5",
          name: "Emily Wilson",
          completedAt: 1750291200000,
        },
      ],
      pendingMembers: [],
      submissions: [
        // {
        //   id: "proj-1-milestone-1-submission-0",
        //   // title: "Requirements Documentation",
        //   submittedBy: "Sarah Johnson",
        //   submittedAt: "2025-03-31T00:00:00.000Z",
        //   description:
        //     "Comprehensive documentation of user requirements, use cases, and initial system architecture.",
        //   // pdfUrl: "https://example.com/submissions/proj-1-1-0.pdf",
        //   externalUrl: "https://github.com/org/proj-1/milestone/1",
        // },
      ],
    },
    {
      id: "proj-1-milestone-2",
      name: "Design & Architecture",
      description:
        "Create detailed system architecture, database schema, and UI/UX designs.",
      status: MilestoneStatus.CREATED,
      dueDate: 1750291200000,
      sequence: 5,
      startDate: 1750291200000,
      completedMembers: [
        {
          id: "proj-1-team-1",
          name: "Sarah Johnson",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-2",
          name: "Michael Chen",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-3",
          name: "Priya Patel",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-4",
          name: "David Rodriguez",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-5",
          name: "Emily Wilson",
          completedAt: 1750291200000,
        },
      ],
      pendingMembers: [],
      submissions: [
        // {
        //   id: "proj-1-milestone-2-submission-0",
        //   title: "System Architecture Document",
        //   submittedBy: "Michael Chen",
        //   submittedAt: "2025-04-26T00:00:00.000Z",
        //   description:
        //     "Detailed system architecture including component diagrams, database schema, and API specifications.",
        //   pdfUrl: "https://example.com/submissions/proj-1-2-0.pdf",
        //   externalUrl: "https://github.com/org/proj-1/milestone/2",
        // },
        // {
        //   id: "proj-1-milestone-2-submission-1",
        //   title: "UI/UX Design Mockups",
        //   submittedBy: "Emily Wilson",
        //   submittedAt: "2025-04-23T00:00:00.000Z",
        //   description:
        //     "Complete set of UI/UX mockups for all application screens and user flows.",
        //   pdfUrl: "https://example.com/submissions/proj-1-2-1.pdf",
        //   externalUrl: undefined,
        // },
      ],
    },
    {
      id: "proj-1-milestone-3",
      name: "Core Implementation",
      description:
        "Develop core system components, database integration, and basic functionality.",
      status: MilestoneStatus.CREATED,
      dueDate: 1750291200000,
      sequence: 5,
      startDate: 1750291200000,
      completedMembers: [
        {
          id: "proj-1-team-2",
          name: "Michael Chen",
          completedAt: 1750291200000,
        },
        {
          id: "proj-1-team-4",
          name: "David Rodriguez",
          completedAt: 1750291200000,
        },
      ],
      pendingMembers: [
        {
          id: "proj-1-team-1",
          name: "Sarah Johnson",
        },
        {
          id: "proj-1-team-3",
          name: "Priya Patel",
        },
        {
          id: "proj-1-team-5",
          name: "Emily Wilson",
        },
      ],
      submissions: [
        // {
        //     id: "proj-1-milestone-3-submission-0",
        //     title: "Database Implementation",
        //     submittedBy: "Michael Chen",
        //     submittedAt: "2025-05-05T00:00:00.000Z",
        //     description:
        //       "Implementation of database schema, migrations, and core data access layer.",
        //     pdfUrl: "https://example.com/submissions/proj-1-3-0.pdf",
        //     externalUrl: "https://github.com/org/proj-1/milestone/3/progress",
        //   },
        //   {
        //     id: "proj-1-milestone-3-submission-1",
        //   title: "API Endpoints Implementation",
        //   submittedBy: "David Rodriguez",
        //   submittedAt: "2025-05-06T00:00:00.000Z",
        //   description:
        //     "Implementation of core API endpoints with authentication and basic validation.",
        //   pdfUrl: "https://example.com/submissions/proj-1-3-1.pdf",
        //   externalUrl: "https://github.com/org/proj-1/milestone/3/api",
        // },
      ],
    },
    {
      id: "proj-1-milestone-4",
      name: "Feature Implementation",
      description:
        "Implement all planned features, UI components, and integration with external services.",
      status: MilestoneStatus.CREATED,
      dueDate: 1750291200000,
      sequence: 5,
      startDate: 1750291200000,
      completedMembers: [
        {
          id: "proj-1-team-5",
          name: "Emily Wilson",
          completedAt: 1750291200000,
        },
      ],
      pendingMembers: [
        {
          id: "proj-1-team-1",
          name: "Sarah Johnson",
        },
        {
          id: "proj-1-team-2",
          name: "Michael Chen",
        },
        {
          id: "proj-1-team-3",
          name: "Priya Patel",
        },
        {
          id: "proj-1-team-4",
          name: "David Rodriguez",
        },
      ],
      submissions: [
        // {
        //   id: "proj-1-milestone-4-submission-0",
        //   title: "UI Components Implementation",
        //   submittedBy: "Emily Wilson",
        //   submittedAt: "2025-05-20T00:00:00.000Z",
        //   description:
        //     "Implementation of core UI components and responsive layouts based on the approved designs.",
        //   pdfUrl: "https://example.com/submissions/proj-1-4-0.pdf",
        //   externalUrl: "https://github.com/org/proj-1/milestone/4/ui",
        // },
      ],
    },
    {
      id: "proj-1-milestone-5",
      name: "Testing & Deployment",
      description:
        "Comprehensive testing, bug fixes, and production deployment.",
      status: MilestoneStatus.CREATED,
      dueDate: 1750291200000,
      sequence: 5,
      startDate: 1750291200000,
      completedMembers: [],
      pendingMembers: [
        {
          id: "proj-1-team-1",
          name: "Sarah Johnson",
        },
        {
          id: "proj-1-team-2",
          name: "Michael Chen",
        },
        {
          id: "proj-1-team-3",
          name: "Priya Patel",
        },
        {
          id: "proj-1-team-4",
          name: "David Rodriguez",
        },
        {
          id: "proj-1-team-5",
          name: "Emily Wilson",
        },
      ],
      submissions: [],
    },
  ],
};

// Static team data
const staticTeams: Record<string, TeamMember[]> = {
  "proj-1": [
    {
      id: "proj-1-team-1",
      firstName: "Sarah",
      lastName: "Johnson",
      role: "Project Manager",
      email: "sarah.johnson@example.com",
      avatarUrl: "https://i.pravatar.cc/150?u=proj-1-0",
    },
    {
      id: "proj-1-team-2",
      firstName: "Michael",
      lastName: "Chen",
      role: "Backend Developer",
      email: "michael.chen@example.com",
      avatarUrl: "https://i.pravatar.cc/150?u=proj-1-1",
    },
    {
      id: "proj-1-team-3",
      firstName: "Priya",
      lastName: "Patel",
      role: "Frontend Developer",
      email: "priya.patel@example.com",
      avatarUrl: "https://i.pravatar.cc/150?u=proj-1-2",
    },
    {
      id: "proj-1-team-4",
      firstName: "David",
      lastName: "Rodriguez",
      role: "DevOps Engineer",
      email: "david.rodriguez@example.com",
      avatarUrl: "https://i.pravatar.cc/150?u=proj-1-3",
    },
    {
      id: "proj-1-team-5",
      firstName: "Emily",
      lastName: "Wilson",
      role: "UI/UX Designer",
      email: "emily.wilson@example.com",
      avatarUrl: "https://i.pravatar.cc/150?u=proj-1-4",
    },
  ],
};

// Static pull request data
const staticPullRequests: Record<string, PullRequest[]> = {
  "proj-1": [
    {
      id: "proj-1-pr-open-1",
      title: "Feature: Implement new authentication flow",
      number: 1,
      url: "https://github.com/org/proj-1/pull/1",
      createdAt: "2025-03-30T00:00:00.000Z",
      status: PullRequestStatus.OPEN,
      author: "Michael Chen",
      llmAnalysis: mockLLMAnalysis,
    },
    {
      id: "proj-1-pr-open-2",
      title: "Feature: Implement new dashboard component",
      number: 2,
      url: "https://github.com/org/proj-1/pull/2",
      createdAt: "2025-03-29T00:00:00.000Z",
      status: PullRequestStatus.CLOSED,
      author: "Priya Patel",
      llmAnalysis: undefined,
    },
    {
      id: "proj-1-pr-closed-1",
      title: "Fix: Resolve API integration issues",
      number: 3,
      url: "https://github.com/org/proj-1/pull/3",
      createdAt: "2025-03-28T00:00:00.000Z",
      status: PullRequestStatus.CLOSED,
      author: "David Rodriguez",
      llmAnalysis: mockLLMAnalysis,
    },
    {
      id: "proj-1-pr-closed-2",
      title: "Fix: Update styling for mobile view",
      number: 4,
      url: "https://github.com/org/proj-1/pull/4",
      createdAt: "2025-03-27T00:00:00.000Z",
      status: PullRequestStatus.CLOSED,
      author: "Emily Wilson",
      llmAnalysis: undefined,
    },
  ],
};

// Find project by ID from mock data
export const findProjectById = (projectId: string): Project | null => {
  const project = mockProjects.find((p) => p.id === projectId);

  if (project) {
    // Return project with static data
    return {
      ...project,
      milestones: staticMilestones[projectId] || [],
      team: staticTeams[projectId] || [],
      pullRequests: staticPullRequests[projectId] || [],
      // scrumMeetings: staticScrumMeetings[projectId] || [],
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

export const mockProjectPullRequests = {
  data: {
    metadata: {
      current_page: 1,
      page_size: 10,
      total_records: 1,
      has_next_page: false,
    },
    data: [
      {
        results: [
          {
            _id: "68341be803febb7e3a609b59",
            id: 2499346531,
            created_at: 1748245480075,
            github_user: "Notorious97",
            is_deleted: false,
            number: 30,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-05-05T17:29:26Z",
            pr_merged_at: null,
            pr_updated_at: "2025-05-26T07:51:42Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "test: test commit for sonar",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/30",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [
              {
                timestamp: "2025-05-05T17:29:31",
                metadata: {
                  analysed_at: "2025-05-05T17:29:31+00:00",
                  created_at: 1748245900618,
                  last_commit_sha: "409133f2dc9776cabe22bf5e438d82b82694a267",
                  llm_detailed_findings:
                    "TYPE: Code Smell\nFILE: app/services/App.java\nLINES: 10\nHEADER: Use of System.out.println for Application Status\nSEVERITY: Low\nDESCRIPTION_START\nThe application status message is being printed using System.out.println. In Spring Boot applications, it's considered a best practice to use a logger (such as the one provided by SLF4J or logback) for outputting status or diagnostic information. Direct use of System.out can make log aggregation and production monitoring more difficult, and doesn't integrate with Spring Boot's logging facilities.\nDESCRIPTION_END\nCODE_SNIPPET_START\n```java\n10 +        System.out.println(\"Server launched successfully... I hope so?\");\n```\nCODE_SNIPPET_END\nSUGGESTION_START\nReplace System.out.println with a logger, such as LoggerFactory.getLogger(Application.class).info(...), to integrate with standardized logging practices in Spring Boot.\nSUGGESTION_END\n---FINDING_SEPARATOR---",
                  llm_metrics: [
                    {
                      metric: "ai_overall_score",
                      text_value:
                        "The code implements a conventional Spring Boot main application class with no critical issues or bugs identified. However, there is a minor code smell concerning the use of System.out.println for status output (see 'Use of System.out.println for Application Status' finding). The rest adheres to best practices. No tests are included, but for a main method this is common and acceptable at this stage.",
                      value: "92",
                    },
                    {
                      justification:
                        "The PR introduces a single, standard Spring Boot application entrypoint in a new file. No complex business logic is present, and only basic application bootstrapping occurs. Review is straightforward due to the low volume and familiarity of the pattern.",
                      metric: "ai_effort_to_review",
                      value: "1.0",
                    },
                    {
                      justification:
                        "The code is concise, standard, and easy to maintain. The only maintenance concern is the use of System.out.println for logging the startup message—Spring Boot provides more robust logging alternatives. This is a minor issue, see the finding 'Use of System.out.println for Application Status'.",
                      metric: "ai_maintainability_rating",
                      value: "2.0",
                    },
                    {
                      justification:
                        "No runtime logic, error-prone input, or non-deterministic elements exist in this file. The code pattern is highly reliable for the purpose of starting a Spring Boot app.",
                      metric: "ai_reliability_rating",
                      value: "1.0",
                    },
                    {
                      metric: "ai_security_rating",
                      text_value:
                        "No user input, external connections, or sensitive operations are introduced. There are no security concerns within this application's entrypoint.",
                      value: "1.0",
                    },
                    {
                      metric: "ai_tests_status",
                      text_value:
                        "There are no test cases provided in this PR (no test files or code), which is expected for a plain Spring Boot main method. No specific functionality is being tested, so this is not a blocker, but it's worth noting for future, more logic-focused PRs.",
                      value: "Missing",
                    },
                  ],
                  llm_summary:
                    '### 🤖 AI Code Review Summary\n\n**PR Purpose:** Introduces the main Spring Boot application class (`Application.java`) that acts as the entrypoint for app startup.\n\n**Key Review Metrics:**\n- **Estimated Review Effort:** 1/5 (Very low, standard pattern)\n- **Overall Score:** 92/100 (Excellent for this scope)\n- **Test Status:** Missing (expected for main method)\n- **Maintainability:** 2.0/5 (Good, but see note below)\n- **Reliability:** 1.0/5 (Excellent)\n- **Security:** 1.0/5 (Excellent)\n\n**Critical & High Severity Findings:**\n- _None detected._\n\n**Medium/Low Severity Notes:**\n- **Use of System.out.println for Application Status** (`app/services/App.java`, line 10):\n  - It\'s better to use an integrated logging framework rather than `System.out.println`. For example:\n    ```java\n    System.out.println("Server launched successfully... I hope so?");\n    ```\n  - **Suggestion:** Replace with a logger such as SLF4J to integrate with Spring Boot logging (e.g., `LoggerFactory.getLogger(Application.class).info(...)`).\n\n**Positive Highlights:**\n- Follows canonical Spring Boot structure and leverages annotations appropriately.\n- Code is clear and minimal, facilitating maintainability and reliability.\n\n**Next Steps:**\n- Consider adopting proper logging in place of `System.out.println`.\n- No further action is required for tests in this specific context, but ensure tests are included in future logic-adding PRs.\n\n---\n_Overall, this PR is well-structured and merge-ready with a minor recommendation for logging best practice._',
                  number: 30,
                  project_id: "67bd628adf647d049bb0f3fa",
                  pull_request_id: "68341be803febb7e3a609b59",
                  sonar_metrics: [
                    {
                      bestValue: true,
                      metric: "bugs",
                      value: "0",
                    },
                    {
                      bestValue: true,
                      metric: "code_smells",
                      value: "0",
                    },
                    {
                      metric: "security_issues",
                      value:
                        '{"total":0,"HIGH":0,"MEDIUM":0,"LOW":0,"INFO":0,"BLOCKER":0}',
                    },
                    {
                      bestValue: true,
                      metric: "security_rating",
                      value: "1.0",
                    },
                    {
                      bestValue: true,
                      metric: "vulnerabilities",
                      value: "0",
                    },
                  ],
                  updated_at: 1748256915710,
                  url: "https://github.com/trumio/trumio-analytics/pull/30",
                  overall_summary:
                    "The code is well-implemented, adhering to best practices with no bugs, security issues, or vulnerabilities. It is highly reliable and maintainable, with a minor improvement suggested for logging practices. While no tests are included, this is acceptable given the context. Overall, the quality is strong.",
                },
                _id: "68341d8cd0c88625eff89ade",
              },
            ],
          },
          {
            _id: "68341be803febb7e3a609b5a",
            id: 2526582991,
            created_at: 1748245480075,
            github_user: "abhigyantrumio",
            is_deleted: false,
            number: 31,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-05-18T03:33:31Z",
            pr_merged_at: null,
            pr_updated_at: "2025-05-26T07:51:24Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title:
              "Enhance error handling in FeedbackTransformer with specific error typ…",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/31",
            user_id: null,
            github_llm_analysis: [
              {
                timestamp: "2025-05-18T03:33:37",
                metadata: {
                  analysed_at: "2025-05-18T03:33:37+00:00",
                  created_at: 1748245882827,
                  last_commit_sha: "60b7f28062659c47f62e6f29a53283e702d1063a",
                  llm_detailed_findings:
                    "TYPE: Code Smell\nFILE: app/consumer/transformers/feedback_transformer.py\nLINES: 138-152\nHEADER: Repetitive Error Handling Code\nSEVERITY: Low\nDESCRIPTION_START\nEach specific exception handler follows a repeated pattern of logging an error and then raising a corresponding exception with almost the same message format. While this improves clarity and diagnostics, it creates repetitive code blocks which could be condensed to enhance maintainability. This repetition also increases the potential for inconsistencies if any logic needs updating across all handlers in the future.\nDESCRIPTION_END\nCODE_SNIPPET_START\n```python\n138 +        except ConnectionError as e:\n139 +            logger.error(f'Database connection error in feedback_transformer: {e}')\n140 +            raise ConnectionError(f'Failed to connect to MongoDB: {e}') from e\n141 +        except KeyError as e:\n142 +            logger.error(f'Missing key in document structure in feedback_transformer: {e}')\n143 +            raise KeyError(f'Document missing required field: {e}') from e\n144 +        except ValueError as e:\n145 +            logger.error(f'Value error in feedback_transformer: {e}')\n146 +            raise ValueError(f'Invalid value in document: {e}') from e\n147 +        except TypeError as e:\n148 +            logger.error(f'Type error in feedback_transformer: {e}')\n149 +            raise TypeError(f'Unexpected data type in document: {e}') from e\n150          except Exception as e:\n151 +            logger.error(f'Unexpected error in feedback_transformer: {e}')\n152 +            raise Exception(f'Failed to transform feedback document: {e}') from e\n```\nCODE_SNIPPET_END\nSUGGESTION_START\nConsider using a helper function (e.g., `handle_exception`) to encapsulate the repeated logging and raising pattern, or reviewing if some exceptions could be grouped together, for trimming repetitive code. For example, a generic handler taking the type and message could streamline future updates.\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Positive Highlight\nFILE: app/consumer/transformers/feedback_transformer.py\nLINES: 138-152\nHEADER: Improved Granular Exception Handling\nSEVERITY: Info\nDESCRIPTION_START\nAdding specific exception branches for `ConnectionError`, `KeyError`, `ValueError`, and `TypeError` increases error traceability and assists with more accurate failure diagnosis. Each exception now logs context and raises meaningfully, rather than aggregating all errors into a generic block.\nDESCRIPTION_END\nCODE_SNIPPET_START\n```python\n138 +        except ConnectionError as e:\n139 +            logger.error(f'Database connection error in feedback_transformer: {e}')\n140 +            raise ConnectionError(f'Failed to connect to MongoDB: {e}') from e\n```\nCODE_SNIPPET_END\nSUGGESTION_START\nN/A\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Test Quality Note\nFILE: app/consumer/transformers/feedback_transformer.py\nLINES: 138-152\nHEADER: No Test Coverage for New Exception Branches\nSEVERITY: Medium\nDESCRIPTION_START\nAlthough multiple specific exceptions are now caught, the PR does not include any tests that verify this enhanced error handling logic. Since exception-specific code paths are now possible, corresponding unit tests should be added to ensure each branch behaves as expected under error conditions.\nDESCRIPTION_END\nCODE_SNIPPET_START\n```python\n138 +        except ConnectionError as e:\n139 +            logger.error(f'Database connection error in feedback_transformer: {e}')\n140 +            raise ConnectionError(f'Failed to connect to MongoDB: {e}') from e\n```\nCODE_SNIPPET_END\nSUGGESTION_START\nAdd tests for each exception path to verify that the appropriate error is logged and raised when errors occur, including coverage for generic exceptions.\nSUGGESTION_END\n---FINDING_SEPARATOR---",
                  llm_metrics: [
                    {
                      metric: "ai_overall_score",
                      text_value:
                        "This update enhances error handling (see 'Improved Granular Exception Handling') and improves code quality with clear, context-specific logging. There are no bugs, security issues, or API-impacting side-effects visible in the diff. A minor code smell is present regarding the repetitive pattern in exception blocks (see 'Repetitive Error Handling Code'), but its impact is low and does not detract significantly from overall quality. As no test code is shown or altered, full coverage status can't be verified.",
                      value: "94",
                    },
                    {
                      justification:
                        "This PR updates a single file (`app/consumer/transformers/feedback_transformer.py`) to improve error handling by adding more specific exception cases. The changes are local and easy to review, consisting only of well-structured exception blocks that simply log and re-raise with augmented messages. No complex logic or tangled dependencies are involved, thus the review effort is minimal and straightforward.",
                      metric: "ai_effort_to_review",
                      value: "1.0",
                    },
                    {
                      justification:
                        "The try/except blocks increase clarity and debuggability, which is a maintainability improvement. However, the nearly identical structure in each exception handler is a minor code smell for maintainability (see 'Repetitive Error Handling Code'), which slightly impacts the rating.",
                      metric: "ai_maintainability_rating",
                      value: "2.0",
                    },
                    {
                      justification:
                        "The code now reliably distinguishes between error types, logs meaningful context, and raises specific error messages as shown in examples like `logger.error(f'Database connection error in feedback_transformer: {e}')`. No new reliability risks are introduced.",
                      metric: "ai_reliability_rating",
                      value: "1.0",
                    },
                    {
                      metric: "ai_security_rating",
                      text_value:
                        "No user-controlled data is directly logged or included in raised exceptions (exception messages are those from caught exceptions), and no sensitive data exposure or attack surfaces are apparent in the updated error handling.",
                      value: "1.0",
                    },
                    {
                      metric: "ai_tests_status",
                      text_value:
                        "There are no new or modified test cases in the provided diff. The exception handling logic covers runtime behavior, but without corresponding tests to validate the new branches (particularly the different exception types), coverage is lacking. See also 'No Test Coverage for New Exception Branches'.",
                      value: "Missing",
                    },
                  ],
                  llm_summary:
                    "### 🤖 AI Code Review Summary\n\n**PR Goal:** This PR refines error handling in `feedback_transformer.py`, adding granular exception branches with context-specific logging and descriptive error propagation.\n\n**Review Metrics:**\n- **Overall Score:** 94/100  \n- **Effort to Review:** 1 (Very Low)  \n- **Test Status:** Missing\n- **Maintainability:** 2.0  \n- **Reliability:** 1.0 (Excellent)\n- **Security:** 1.0 (Excellent)\n\n---\n\n#### 🔥 Most Critical Findings\n- **No Test Coverage for New Exception Branches**  \n  _(Severity: Medium)_  \n  *File:* `app/consumer/transformers/feedback_transformer.py`  \n  *Lines:* 138-152  \n  New exception branches (e.g., `except ConnectionError as e:`) are not covered with tests. This means error-handling paths are unverified:\n  ```python\n138 +        except ConnectionError as e:\n139 +            logger.error(f'Database connection error in feedback_transformer: {e}')\n140 +            raise ConnectionError(f'Failed to connect to MongoDB: {e}') from e\n  ```\n  **Suggestion:** Please add targeted unit tests for each exception branch to ensure correct logging and propagation.\n\n#### 🟡 Other Notable Issues\n- **Repetitive Error Handling Code**  \n  _(Severity: Low)_  \n  *The code in each exception block repeats the pattern of logging and raising, leading to duplicate structures:*\n  ```python\n142 +            logger.error(f'Missing key in document structure in feedback_transformer: {e}')\n143 +            raise KeyError(f'Document missing required field: {e}') from e\n  ```\n  **Suggestion:** Use a helper function or refactor to reduce repetition and ease maintainability.\n\n#### ✨ Positive Highlights\n- **Improved Granular Exception Handling**  \n  Each exception type is now handled with specific logging and error messages, aiding in root cause analysis and system robustness.\n\n---\n\n**Summary:**\nThis PR strengthens error reporting and diagnosis in the transformer. While improvements are clear, please ensure all new error-handling paths are covered by unit tests and consider refactoring repetitive patterns in the except clauses. Otherwise, this is a solid quality increment.",
                  number: 31,
                  project_id: "67bd628adf647d049bb0f3fa",
                  pull_request_id: "68341be803febb7e3a609b5a",
                  sonar_metrics: [
                    {
                      bestValue: true,
                      metric: "bugs",
                      value: "0",
                    },
                    {
                      bestValue: false,
                      metric: "code_smells",
                      value: "1",
                    },
                    {
                      metric: "ncloc_language_distribution",
                      value: "py=146",
                    },
                    {
                      metric: "security_issues",
                      value:
                        '{"total":0,"HIGH":0,"MEDIUM":0,"LOW":0,"INFO":0,"BLOCKER":0}',
                    },
                    {
                      bestValue: true,
                      metric: "security_rating",
                      value: "1.0",
                    },
                    {
                      metric: "ncloc",
                      value: "146",
                    },
                    {
                      bestValue: true,
                      metric: "vulnerabilities",
                      value: "0",
                    },
                  ],
                  updated_at: 1748256916805,
                  url: "https://github.com/trumio/trumio-analytics/pull/31",
                  overall_summary:
                    "The code demonstrates strong quality with zero bugs, vulnerabilities, or security issues, and improved error handling enhances reliability and debuggability. However, a minor maintainability concern arises from repetitive exception handling patterns. Notably, test coverage for the new changes is absent, leaving runtime validation unconfirmed.",
                },
                _id: "68341d7ad0c88625eff89add",
              },
            ],
          },
          {
            _id: "68341be803febb7e3a609b5b",
            id: 2539192664,
            created_at: 1748245480075,
            github_user: "Notorious97",
            is_deleted: false,
            number: 32,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-05-23T08:26:20Z",
            pr_merged_at: null,
            pr_updated_at: "2025-05-26T07:50:58Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "Test pr integration",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/32",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [
              {
                timestamp: "2025-05-23T08:26:27",
                metadata: {
                  analysed_at: "2025-05-23T08:26:27+00:00",
                  created_at: 1748245857570,
                  last_commit_sha: "74a757c999daedc22b5a96c836ada549a72535a5",
                  llm_detailed_findings:
                    "TYPE: Code Smell\nFILE: .pylintrc\nLINES: 163-163\nHEADER: 'broad-except' Rule Disabled in Linter Config\nSEVERITY: Medium\nDESCRIPTION_START\nThe line '+        broad-except,' disables detection of overly broad exceptions in code (e.g., 'except Exception'). This could lead to missed errors or security vulnerabilities in future Python code if not carefully managed.\nDESCRIPTION_END\nCODE_SNIPPET_START\n163 +        broad-except,\nCODE_SNIPPET_END\nSUGGESTION_START\nRe-enable the 'broad-except' lint rule by removing it from the 'disable' list unless there is a strong, justified project-wide need. Consider addressing specific catch-all exception code patterns instead of globally disabling the rule.\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Maintainability Concern\nFILE: app/config.py\nLINES: 62-69\nHEADER: Inconsistent Global Variable Naming for Config Singleton\nSEVERITY: Low\nDESCRIPTION_START\nChanged global from '_config' (lowercase) to '_CONFIG' (uppercase). While PEP8 suggests uppercase for constants, config singletons are often not truly constant or immutable, and this could be confusing for future maintainers. The use of 'global _CONFIG' is correct, but unclear whether it is intended as a constant or mutable singleton.\nDESCRIPTION_END\nCODE_SNIPPET_START\n62 +_CONFIG: Optional[AppConfig] = None\n...\n66 +    global _CONFIG  # pylint: disable=global-statement\n67 +    if _CONFIG is None:\n68 +        _CONFIG = AppConfig.from_env()\n69 +    return _CONFIG\nCODE_SNIPPET_END\nSUGGESTION_START\nConsider adding a comment explaining the use and intent of '_CONFIG' and evaluating if the uppercase name best represents the intended use (constant vs. singleton/mutable global).\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Code Smell\nFILE: .pylintrc\nLINES: 171-171\nHEADER: Logging String Interpolation Disabled in Linter\nSEVERITY: Low\nDESCRIPTION_START\nThe line '+        logging-fstring-interpolation,' disables checks for string interpolation in logging calls. This could encourage direct use of f-strings in logging (e.g., logger.error(f\"Error: {exc}\")), which is less performant and less safe than passing arguments via logger methods.\nDESCRIPTION_END\nCODE_SNIPPET_START\n171 +        logging-fstring-interpolation,\nCODE_SNIPPET_END\nSUGGESTION_START\nRe-enable 'logging-fstring-interpolation' to improve performance and security when logging. Use logger methods with argument interpolation rather than f-strings in logging.\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Code Smell\nFILE: app/utils/mongo_utils.py\nLINES: 25-28\nHEADER: Too Many Lint Disables in Function Definition\nSEVERITY: Info\nDESCRIPTION_START\nThe line '+    # pylint: disable=too-many-arguments,too-many-positional-arguments' disables two argument-count checks for the 'find_many' async method. While not directly harmful here, overuse can lead to difficult-to-maintain functions over time.\nDESCRIPTION_END\nCODE_SNIPPET_START\n25 +    # pylint: disable=too-many-arguments,too-many-positional-arguments\nCODE_SNIPPET_END\nSUGGESTION_START\nWhere possible, refactor function signatures to avoid excessive arguments or consider alternative patterns. Limit lint disables to cases where necessary and justified.\nSUGGESTION_END\n---FINDING_SEPARATOR---\nTYPE: Positive Highlight\nFILE: app/utils/servicebus_utils.py\nLINES: 51-72\nHEADER: Improved Typing for Public API Methods\nSEVERITY: Info\nDESCRIPTION_START\nSwitched types such as 'list[dict]' to more explicit 'list[dict[str, Any]]' and similarly clarified async generator yields to 'dict[str, Any]'. This improves readability and type checking, aids maintainability, and supports better linting and IDE support.\nDESCRIPTION_END\nCODE_SNIPPET_START\n51 +    async def send_messages(self, data_list: list[dict[str, Any]]) -> None:\n...\n71 +    async def receive_messages(self) -> AsyncGenerator[dict[str, Any], None]:\nCODE_SNIPPET_END\nSUGGESTION_START\nN/A\nSUGGESTION_END\n---FINDING_SEPARATOR---",
                  llm_metrics: [
                    {
                      metric: "ai_overall_score",
                      text_value:
                        "Overall, the code quality is good with no critical bugs or security issues found. Changes are mostly minor refactoring and workflow formatting. Some code style adjustments, e.g., changes to variable naming in 'app/config.py', were clean. Minor maintainability issues are present, such as inconsistent global variable naming, excessive disables in the pylint config, and broad-except disables, but these do not significantly impact the system. There are no new or changed tests, but none are expected for these changes, so the score is not penalized heavily.",
                      value: "88",
                    },
                    {
                      justification:
                        "This PR includes changes in CI/CD workflow files, minor service configuration, and very small Python refactoring. There are no complex algorithms or intricate interdependencies; most changes are formatting, config variable renaming, and typo/style corrections. For instance, the changes in '.github/workflows/analytics-cd.yml' and '.github/workflows/analytics-ci.yml' are simple fixups, and the change from '_config' to '_CONFIG' in 'app/config.py' is straightforward, making the review effort low but requiring basic attention to detail.",
                      metric: "ai_effort_to_review",
                      value: "2.0",
                    },
                    {
                      justification:
                        "Minor maintainability concerns exist, e.g. global variable renaming in 'app/config.py'. The disables of lint rules in '.pylintrc', especially 'broad-except', could allow future code smells, as seen in '+        broad-except,'. The code is otherwise clear and refactorings are improvements, but vigilant maintenance of linter rules is recommended.",
                      metric: "ai_maintainability_rating",
                      value: "2.0",
                    },
                    {
                      justification:
                        "No reliability-impacting changes found. The refactor in 'app/config.py' uses a more Pythonic global pattern. The update in '.pylintrc' could allow less reliable code in the future, due to the 'broad-except' disable. However, the present code is correct and stable.",
                      metric: "ai_reliability_rating",
                      value: "2.0",
                    },
                    {
                      metric: "ai_security_rating",
                      text_value:
                        "There are no new security vulnerabilities introduced. However, the change in '.pylintrc' allowing 'broad-except' could result in weaker exception handling in the future. This is flagged as a potential concern, as broad exception catching may mask real errors.",
                      value: "2.0",
                    },
                    {
                      metric: "ai_tests_status",
                      text_value:
                        "No test code is added or modified in this PR. Since changes are mostly CI/CD and config updates, this is expected; however, Python modules touched ('app/config.py' and 'app/utils/mongo_utils.py') are not covered by explicit tests here, so the rating is 'Missing'.",
                      value: "Missing",
                    },
                  ],
                  llm_summary:
                    "### 🤖 AI Code Review Summary\n\n**PR Title**: title  \n**Description**: description\n\n---\n#### **Key Review Metrics**\n- **Overall Score**: 88/100 (Good quality, minor issues)\n- **Effort to Review**: 2.0/5 (Low effort)\n- **Test Status**: `Missing` (No new/changed tests)\n- **Maintainability**: 2.0 (Good)\n- **Reliability**: 2.0 (Good)\n- **Security**: 2.0 (Good)\n\n---\n#### **Most Important Issues & Suggestions**\n- **Medium Code Smell**: `'broad-except' Rule Disabled in Linter Config`  \n  **File**: `.pylintrc`, Line 163  \n  *Disabling detection of broad exception blocks could let real errors slip by and is discouraged.*\n  ```text\n163 +        broad-except,\n  ```\n  **Suggestion**: Re-enable this rule to catch potential issues or document/justify its permanent disabling.\n\n- **Maintainability Concern**: `Inconsistent Global Variable Naming for Config Singleton`  \n  **File**: `app/config.py`, Lines 62-69  \n  *Changing `_config` to `_CONFIG` adds clarity but could cause confusion regarding intent (constant vs. mutable singleton).*\n  ```python\n62 +_CONFIG: Optional[AppConfig] = None\n...\n66 +    global _CONFIG  # pylint: disable=global-statement\n67 +    if _CONFIG is None:\n68 +        _CONFIG = AppConfig.from_env()\n69 +    return _CONFIG\n  ```\n  **Suggestion**: Clarify/provide comments about intent and usage.\n\n- **Low Code Smell**: `Logging String Interpolation Disabled in Linter`  \n  **File**: `.pylintrc`, Line 171  \n  *Disabling this check could promote risky logging patterns.*\n  ```text\n171 +        logging-fstring-interpolation,\n  ```\n  **Suggestion**: Prefer passing variables to logger methods, not f-strings directly.\n\n- **Info**: `Too Many Lint Disables in Function Definition`  \n  **File**: `app/utils/mongo_utils.py`, Line 25  \n  ```python\n25 +    # pylint: disable=too-many-arguments,too-many-positional-arguments\n  ```\n  Overuse of disables can reduce code maintainability; refactor if possible.\n\n---\n#### **Positive Highlights**\n- Good update to type hints in `servicebus_utils.py` for better typing and code clarity.\n- Clear and safe refactoring of config singleton access in `app/config.py`.\n\n---\n#### **Summary**\nThis PR features minor but positive improvements to typing and CI/CD workflows, along with safe refactors and some maintainability enhancements. The disabling of lint rules ('broad-except', etc.) poses a moderate risk to future code hygiene—reconsider these unless strictly necessary. No critical issues identified; merge readiness is good.",
                  number: 32,
                  project_id: "67bd628adf647d049bb0f3fa",
                  pull_request_id: "68341be803febb7e3a609b5b",
                  sonar_metrics: [
                    {
                      bestValue: true,
                      metric: "bugs",
                      value: "0",
                    },
                    {
                      bestValue: true,
                      metric: "code_smells",
                      value: "0",
                    },
                    {
                      metric: "ncloc_language_distribution",
                      value: "docker=43;py=235;yaml=12",
                    },
                    {
                      metric: "security_issues",
                      value:
                        '{"total":0,"HIGH":0,"MEDIUM":0,"LOW":0,"INFO":0,"BLOCKER":0}',
                    },
                    {
                      bestValue: true,
                      metric: "security_rating",
                      value: "1.0",
                    },
                    {
                      metric: "ncloc",
                      value: "290",
                    },
                    {
                      bestValue: true,
                      metric: "vulnerabilities",
                      value: "0",
                    },
                  ],
                  updated_at: 1748256917896,
                  url: "https://github.com/trumio/trumio-analytics/pull/32",
                  overall_summary:
                    "The code demonstrates high quality with no bugs, security issues, or vulnerabilities detected. Refactoring and style improvements enhance clarity, but minor maintainability concerns like broad-except disables in linting and inconsistent global variable naming warrant attention. Test coverage is missing for affected Python modules but is not critical for the changes made.",
                },
                _id: "68341d61d0c88625eff89adc",
              },
            ],
          },
          {
            _id: "68341be803febb7e3a609b5c",
            id: 2539367615,
            created_at: 1748245480075,
            github_user: "Notorious97",
            is_deleted: false,
            number: 33,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-05-23T09:43:54Z",
            pr_merged_at: null,
            pr_updated_at: "2025-05-26T10:55:25Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "Test pr",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/33",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [
              {
                timestamp: "2025-05-23T09:43:59",
                metadata: {
                  analysed_at: "2025-05-23T09:43:59Z",
                  created_at: 1748256924430,
                  github_user: "Notorious97",
                  last_commit_sha: "a8d908c3f68162052f4094a19d31f23301156526",
                  llm_metrics: [
                    {
                      bestValue: true,
                      metric: "bugs",
                      value: "0",
                    },
                    {
                      bestValue: true,
                      metric: "code_smells",
                      value: "0",
                    },
                    {
                      bestValue: true,
                      metric: "reliability_rating",
                      value: "1.0",
                    },
                    {
                      bestValue: true,
                      metric: "security_rating",
                      value: "1.0",
                    },
                    {
                      bestValue: true,
                      metric: "maintainability_rating",
                      value: "1.0",
                    },
                    {
                      metric: "maintainability_issues",
                      value:
                        '{"total": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
                    },
                    {
                      metric: "reliability_issues",
                      value:
                        '{"total": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
                    },
                    {
                      metric: "security_issues",
                      value:
                        '{"total": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "INFO": 0, "BLOCKER": 0}',
                    },
                  ],
                  llm_summary: {
                    estimated_effort_to_review: 1,
                    key_issues_to_review: [],
                    relevant_tests: "No",
                    score: "100",
                    security_concerns: "Yes",
                  },
                  number: 33,
                  org_slug_id: "66e1248634f10fd6e0da27fe",
                  project_id: "67bd628adf647d049bb0f3fa",
                  pull_request_id: "68341be803febb7e3a609b5c",
                  sonar_metrics: [
                    {
                      bestValue: true,
                      metric: "bugs",
                      value: "0",
                    },
                    {
                      bestValue: true,
                      metric: "code_smells",
                      value: "0",
                    },
                    {
                      metric: "security_issues",
                      value:
                        '{"total":0,"HIGH":0,"MEDIUM":0,"LOW":0,"INFO":0,"BLOCKER":0}',
                    },
                    {
                      bestValue: true,
                      metric: "security_rating",
                      value: "1.0",
                    },
                    {
                      bestValue: true,
                      metric: "vulnerabilities",
                      value: "0",
                    },
                  ],
                  updated_at: 1748258716825,
                  url: "https://github.com/trumio/trumio-analytics/pull/33",
                  user_id: "670619f375eb631031262a69",
                  overall_summary:
                    "The code demonstrates exceptional quality with no detected bugs, vulnerabilities, or code smells. It achieves top ratings in security, reliability, and maintainability, showcasing robust design and adherence to best practices. Overall, the code is highly reliable, secure, and well-maintained, reflecting thorough development standards.",
                },
                _id: "6834489c0825a3f4de3304f0",
              },
            ],
          },
          {
            _id: "68341be803febb7e3a609b5f",
            id: 2433373684,
            created_at: 1748245480075,
            github_user: "Notorious97",
            is_deleted: false,
            number: 25,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-04-02T07:39:09Z",
            pr_merged_at: null,
            pr_updated_at: "2025-04-15T08:37:22Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "fix: test commit to test summarization",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/25",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [],
          },
          {
            _id: "68341be803febb7e3a609b61",
            id: 2299389373,
            created_at: 1748245480075,
            github_user: "Notorious97",
            is_deleted: false,
            number: 13,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-01-27T09:06:12Z",
            pr_merged_at: null,
            pr_updated_at: "2025-04-08T08:26:37Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title:
              "feat: add pg functions to aggregate un processed rows with lock and u…",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/13",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [],
          },
          {
            _id: "68341be803febb7e3a609b62",
            id: 2327746219,
            created_at: 1748245480076,
            github_user: "saharoysoham",
            is_deleted: false,
            number: 17,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-02-11T05:12:10Z",
            pr_merged_at: null,
            pr_updated_at: "2025-04-08T08:25:30Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "Feat/rag llm integration",
            updated_at: 1748309548006,
            url: "https://github.com/trumio/trumio-analytics/pull/17",
            user_id: null,
            github_llm_analysis: [],
          },
          {
            _id: "68341be803febb7e3a609b63",
            id: 2438666969,
            created_at: 1748245480076,
            github_user: "ria-naik",
            is_deleted: false,
            number: 26,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-04-04T06:26:20Z",
            pr_merged_at: null,
            pr_updated_at: "2025-04-08T08:23:10Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "feat:testing",
            updated_at: 1748309548013,
            url: "https://github.com/trumio/trumio-analytics/pull/26",
            user_id: null,
            github_llm_analysis: [],
          },
          {
            _id: "68341be803febb7e3a609b69",
            id: 2352204334,
            created_at: 1748245480076,
            github_user: "Notorious97",
            is_deleted: false,
            number: 19,
            org_slug_id: "66e1248634f10fd6e0da27fe",
            pr_closed_at: null,
            pr_created_at: "2025-02-23T16:33:12Z",
            pr_merged_at: null,
            pr_updated_at: "2025-02-23T16:33:37Z",
            project_id: "67bd628adf647d049bb0f3fa",
            state: "open",
            title: "Update Jenkinsfile",
            updated_at: 1748309548013,
            url: "https://github.com/trumio/trumio-analytics/pull/19",
            user_id: "670619f375eb631031262a69",
            github_llm_analysis: [],
          },
        ],
        open_count: 9,
        closed_count: 25,
      },
    ],
  },
  status: "SUCCESS",
};

export const mockFeedback = [
  {
    _id: "674c134607d187d9941efb89",
    created_at: 1733038918537,
    updated_at: 1733038918537,
    is_deleted: false,
    feedback_id: "673c823cdeed7cfe6cb48e9q",
    feedback_result: {
      q1_collaboration: 5,
      "q1_collaboration-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q2_communication: 4,
      "q2_communication-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q3_leadership: 4,
      "q3_leadership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q4_ownership: 3,
      "q4_ownership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q5_analyticalThinking: 4,
      "q5_analyticalThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q6_innovativeThinking: 5,
      "q6_innovativeThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q7_recognition: "kudos",
      "q7_recognition-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
    },
    type: "PEER_TO_PEER",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0e",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "672b4378583e86b84cbd51c3",
      user_type: "TALENT",
      name: "Ava Patel",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "672b40c3583e86b84cbd50c3",
      user_type: "TALENT",
      team_id: "",
      name: "Liam Chen",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 4,
    is_kudos: true,
    is_wow: false,
  },
  {
    _id: "674c498107d187d9941efb8e",
    created_at: 1733052801883,
    updated_at: 1733052801883,
    is_deleted: false,
    feedback_id: "673c823cdeed7cfe6bb48e9j",
    feedback_result: {
      q1_collaboration: 5,
      "q1_collaboration-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q2_communication: 4,
      "q2_communication-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q3_leadership: 4,
      "q3_leadership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q4_ownership: 3,
      "q4_ownership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q5_analyticalThinking: 4,
      "q5_analyticalThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q6_innovativeThinking: 5,
      "q6_innovativeThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
      q7_recognition: "kudos",
      "q7_recognition-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eleifend neque vitae sem cursus iaculis. In congue lacus consequat, efficitur diam in, aliquet nisl. Praesent non ante ornare ipsum placerat bibendum ac vel augue. Quisque lacinia erat mi, quis laoreet lacus imperdiet et. Vestibulum pharetra nec nisl et viverra. Fusce varius nunc sed augue rhoncus, et pulvinar tellus tincidunt. Donec viverra justo sagittis sapien commodo condimentum. In venenatis tincidunt sodales. Donec volutpat dapibus nibh quis porttitor.",
    },
    type: "PEER_TO_PEER",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "672b40c3583e86b84cbd50c3",
      user_type: "TALENT",
      name: "Liam Chen",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "672b4378583e86b84cbd51c3",
      user_type: "TALENT",
      team_id: "",
      name: "Ava Patel",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: false,
    is_wow: false,
  },
  {
    _id: "674c49c407d187d9941efb93",
    created_at: 1733052868594,
    updated_at: 1733052868594,
    is_deleted: false,
    feedback_id: "673c81e2deed7cfe6bb48e9a",
    feedback_result: {
      q1_collaboration: 4,
      q2_communication: 5,
      q3_leadership: 3,
      q4_ownership: 4,
      q5_analyticalThinking: 5,
      q6_innovativeThinking: 4,
      q7_areasOfDevelopment: [
        "Communication",
        "Collaboration & Teamwork",
        "Project Delivery Skills",
      ],
      q8_recognition: "wow",
      q9_qualitativeFeedback:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
    },
    type: "MANAGER_TO_PEER",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "6710beb143ecdeaeffde0616",
      user_type: "CLIENT",
      org_slug_id: "5bd0fe4f5311236168a109ca",
      name: "Sophia Williams",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "672b40c3583e86b84cbd50c3",
      user_type: "TALENT",
      team_id: "",
      name: "Liam Chen",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: false,
    is_wow: false,
  },
  {
    _id: "674c49e307d187d9941efb96",
    created_at: 1733052899882,
    updated_at: 1733052899882,
    is_deleted: false,
    feedback_id: "673c81e2deed7cfe6bs48e9d",
    feedback_result: {
      q1_collaboration: 4,
      "q1_collaboration-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q2_communication: 3,
      "q2_communication-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q3_leadership: 4,
      "q3_leadership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q4_ownership: 4,
      "q4_ownership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q5_analyticalThinking: 3,
      "q5_analyticalThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q6_innovativeThinking: 4,
      "q6_innovativeThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q7_areasOfDevelopment: [
        "Communication",
        "Collaboration & Teamwork",
        "Time Management",
        "Goal setting Skills",
      ],
      "q7_areasOfDevelopment-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q8_recognition: "wow",
      "q8_recognition-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
      q9_qualitativeFeedback:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin risus nulla, sagittis ultricies blandit sit amet, venenatis nec arcu. Ut sit amet pulvinar dolor. Vivamus a tincidunt ante, eu posuere orci. Nam eu tincidunt magna. Quisque nulla velit, viverra id porttitor sed, ultrices nec ipsum. Nulla facilisi. Sed eget felis nulla. Ut pharetra ut arcu a rutrum. Aliquam hendrerit ornare mauris, at feugiat enim scelerisque ac. Suspendisse auctor dui eu quam sagittis auctor. Proin vel dolor libero.",
    },
    type: "MANAGER_TO_PEER",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "6710beb143ecdeaeffde0616",
      user_type: "CLIENT",
      org_slug_id: "5bd0fe4f5311236168a109ca",
      name: "Sophia Williams",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "672b4378583e86b84cbd51c3",
      user_type: "TALENT",
      team_id: "",
      name: "Ava Patel",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: false,
    is_wow: false,
  },
  {
    _id: "674c4a4807d187d9941efb9a",
    created_at: 1733053000426,
    updated_at: 1733053000426,
    is_deleted: false,
    feedback_id: "673c8288deed7cfe6bb48e9f",
    feedback_result: {
      q1_completeness: 3,
      q2_qualityOfDeliverables: 3,
      q3_timeliness: 4,
      q4_innovation: 3,
      q5_topLeaders: [
        {
          first_name: "FlexFlex",
          last_name: "Anan",
          image_uri: "",
          role_name: "AI Ethics Specialist",
          appreciation_score: null,
          averageRating: null,
          team_id: "673f3c4ffc73710771bfe045",
          _id: "672b4378583e86b84cbd51c3",
        },
        {
          first_name: "Praneeth",
          last_name: "Reddy",
          image_uri:
            "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
          role_name: "Algorithm Engineer",
          appreciation_score: null,
          averageRating: null,
          team_id: "673f3c4ffc73710771bfe045",
          _id: "670619f375eb631031262a69",
        },
      ],
      q6_qualitativeFeedback: "jjhjh",
    },
    type: "MANAGER_TO_TEAM",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "6710beb143ecdeaeffde0616",
      user_type: "CLIENT",
      org_slug_id: "5bd0fe4f5311236168a109ca",
      name: "Sophia Williams",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "",
      user_type: "TALENT",
      team_id: "672b40c3583e86b84cbd50c3",
      name: "Team",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: false,
    is_wow: false,
  },
  {
    _id: "674c4a4807d187d9941dfb9a",
    created_at: 1733053000426,
    updated_at: 1733053000426,
    is_deleted: false,
    feedback_id: "673c8288deed7cfe6bb48d9g",
    feedback_result: {
      q1_completeness: 3,
      "q1_completeness-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q2_qualityOfDeliverables: 4,
      "q2_qualityOfDeliverables-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q3_timeliness: 5,
      "q3_timeliness-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q4_innovation: 4,
      "q4_innovation-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q5_topLeaders: [
        {
          first_name: "Praneeth",
          last_name: "Reddy",
          image_uri:
            "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
          role_name: "Algorithm Engineer",
          appreciation_score: null,
          averageRating: null,
          team_id: "673f3c4ffc73710771bfe045",
          _id: "670619f375eb631031262a69",
        },
        {
          first_name: "FlexFlex",
          last_name: "Anan",
          image_uri: "",
          role_name: "AI Ethics Specialist",
          appreciation_score: null,
          averageRating: null,
          team_id: "673f3c4ffc73710771bfe045",
          _id: "672b4378583e86b84cbd51c3",
        },
      ],
      q6_qualitativeFeedback:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
    },
    type: "MANAGER_TO_TEAM",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "6710beb143ecdeaeffde0616",
      user_type: "CLIENT",
      org_slug_id: "5bd0fe4f5311236168a109ca",
      name: "Sophia Williams",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "",
      user_type: "TALENT",
      team_id: "672b40c3583e86b84cbd50c3",
      name: "Team",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: true,
    is_wow: true,
  },

  {
    _id: "67114e4b2eb1fcb4cffcc75f",
    created_at: 1733207641935,
    updated_at: 1733207641935,
    is_deleted: false,
    feedback_id: "67114e4b2eb1fcb4cffcc75h",
    feedback_result: {
      q1_collaboration: 4,
      "q1_collaboration-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q2_communication: 5,
      "q2_communication-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q3_leadership: 4,
      "q3_leadership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q4_ownership: 4,
      "q4_ownership-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q5_analyticalThinking: 5,
      "q5_analyticalThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q6_innovativeThinking: 4,
      "q6_innovativeThinking-Comment":
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
      q7_qualitativeFeedback:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate ornare libero et faucibus. Nullam fermentum turpis purus, non vehicula nibh vestibulum imperdiet. Quisque lacus sem, dignissim non tincidunt nec, malesuada volutpat ex. Nulla iaculis, nibh in semper posuere, elit ipsum lobortis odio, a posuere ante ante vel mauris. Aliquam sit amet massa tristique sapien scelerisque scelerisque. Aenean feugiat bibendum ligula, at cursus odio aliquet sit amet. Donec tincidunt arcu pellentesque urna volutpat pulvinar.",
    },
    type: "SELF",
    org_slug_id: "5bd0fe4f5311236168a109ca",
    milestone_id: "682326e02e58501ebe6efc0d",
    project_id: "67d87234e0e441cdd0033bcd",
    giver: {
      user_id: "67078a36ab23e90ffd91a191",
      user_type: "TALENT",
      name: "Noah Kim",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    receiver: {
      user_id: "67078a36ab23e90ffd91a191",
      user_type: "TALENT",
      team_id: "",
      name: "Noah Kim",
      image_uri:
        "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
    },
    overall_score: 0,
    is_kudos: false,
    is_wow: false,
  },
];

export const mockTalentData = {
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
      type: "MANAGER_TO_PEER",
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
      type: "PEER_TO_PEER",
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
      type: "SELF",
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

export const developmentQuality = {
  data: [
    {
      _id: "kp2qsyBm5Da5VgrvHefE",
      project_id: "67fd047fe699730ca2a9fd5d",
      user_id: "682457cdf9b0f15dd9488432",
      week_start_date: "2020-01-01T00:00:00",
      analysis_flags: ["CONSISTENT_PERFORMANCE"],
      created_at: "2025-06-05T17:52:06.353000",
      github_username: "rhemaangel25",
      overall_grade: "B",
      summary_text:
        '# Weekly Technical Assessment Report  \n**Developer:** rhemaangel25  \n**User ID:** 682457cdf9b0f15dd9488432  \n**Reporting Period:** 2020-01-01 to 2025-12-31  \n\n---\n\n## 1. Overall Weekly Assessment & Key Accomplishments/Concerns\n\nThis week, rhemaangel25 demonstrated a **consistent and solid performance**, aligning well with the assigned overall grade **B** and flagged as **CONSISTENT_PERFORMANCE** by the automated analysis. The developer focused on a significant, complex feature enhancement involving the overhaul of the loan repayment UI and business logic in a React frontend, as evidenced by PR #14.\n\n**Key Accomplishments:**\n- Delivered a comprehensive loan repayment page (`loanrepayment.js`) featuring dynamic loan selection, EMI calculation by term, part-payment support, and remaining balance calculation.\n- Implemented user authentication gating before allowing repayments.\n- Addressed a non-functional bug by fixing the HomePage import case sensitivity issue (`App.js`).\n- Adjusted backend configuration by updating the database password for local development (`application.properties`).\n- Temporarily disabled the part-payment input in loan addition UI by commenting it out, likely as a tactical decision.\n\n**Critical Concerns:**\n- The loan repayment page contains a **critical bug** in the calculation of the `remainingAmount` which can lead to `NaN` values and UI breakage when inputs are empty or invalid.\n- Input validation for the part-payment field is insufficient, allowing blank or invalid inputs that propagate errors downstream.\n- Presence of commented-out legacy code blocks creates unnecessary maintenance noise.\n- Hardcoded API endpoints (localhost URLs) and minimal user-facing error feedback reduce code flexibility and degrade user experience.\n- No automated tests were added or updated for this complex logic, raising maintainability and reliability concerns.\n\nThe **SonarQube metrics** corroborate this assessment: with a single PR analyzed this week, there were **zero vulnerabilities or code smells detected**, and the security rating was an excellent **A**. However, this analysis might not fully capture the logical bugs and input validation issues found by the AI review.\n\n---\n\n## 2. Technical Deep Dive, Code Quality, and Work Breakdown\n\n### Work Breakdown and Execution Quality\n\n- **Loan Repayment UI & Logic (PR #14):**  \n  rhemaangel25 implemented a React-based loan repayment page that fetches active loans from the backend, calculates EMIs dynamically based on terms, handles part payments, and computes remaining balances. The UI integrates authentication gating to secure payment submission. The developer also fixed ancillary issues like the HomePage import case and backend DB password configuration.\n\n- **Code Quality:**\n  - The codebase shows good modularity and naming conventions (`Maintainability: 3.0/5`).\n  - Logic separation is adequate but cluttered by legacy commented code blocks, which should be cleaned.\n  - Error handling is present but inconsistent, and some calculation logic suffers from bugs.\n  - Security enforcement exists with bearer token checks, but SPA storage risks remain unmitigated (`Security: 2.0/5`).\n  - No tests accompany this complex feature, increasing review effort and risk (`Estimated Review Effort: 4.0/5`).\n\n### Detailed Technical Issues and Implications\n\n- **Critical Bug in Remaining Amount Calculation:**  \n  The calculation:  \n  ```js\n  const remaining = loanAmount - (parseFloat(partPayment) + parseFloat(emi));\n  setRemainingAmount(remaining.toFixed(2));\n  ```  \n  does not guard against `NaN` produced when inputs are empty strings, causing UI crashes due to `.toFixed()` on NaN. This is a high-severity bug impacting reliability and user experience. A robust fallback to zero defaults is necessary here.\n\n- **Input Validation Weakness:**  \n  The part-payment input field lacks validation and allows empty or invalid inputs:  \n  ```jsx\n  <input type="number" value={partPayment} onChange={(e) => setPartPayment(e.target.value)} />\n  ```  \n  This propagates invalid values into calculations, triggering the critical bug above. Input sanitization, min-value enforcement, and defaulting blank inputs to zero are recommended.\n\n- **Code Smells: Legacy Commented Code:**  \n  Commented-out `useEffect` hooks and UI blocks add noise and confusion, increasing maintenance cost and reducing clarity. Removing or properly documenting these blocks is advised.\n\n- **Hardcoded API URLs and User Feedback Gaps:**  \n  All backend URLs are hardcoded to `http://localhost:8080`, reducing flexibility for different environments. Error handling is minimal and mostly logged to the console, with no visible UI notifications for success or failure states. This limits user feedback and complicates debugging.\n\n- **Testing Deficiency:**  \n  No tests were added or modified for this new and complex UI logic, increasing the review effort and risk of regressions or undetected bugs.\n\n### PR Throughput and Lifecycle\n\n- Only **one PR (PR #14)** was submitted and remains **open**, indicating the feature is under active development but not yet merged.\n- No merged PRs this week, so impact on production codebase is pending.\n- The PR size and complexity justify the relatively high review effort score.\n\n---\n\n## 3. Progress Tracking & Forward Plan/Recommendations\n\n### Recommendations for Immediate Improvement\n\n1. **Fix Critical Calculation Bug:**  \n   Implement safe parsing with fallback defaults in all numeric calculations to prevent `NaN`. For example:  \n   ```js\n   const safeParse = (val) => isNaN(parseFloat(val)) ? 0 : parseFloat(val);\n   const remaining = loanAmount - (safeParse(partPayment) + safeParse(emi));\n   setRemainingAmount(remaining.toFixed(2));\n   ```\n\n2. **Enhance Input Validation:**  \n   Add validation logic to the part-payment input field to disallow empty, negative, or non-numeric entries. Consider adding HTML5 attributes like `min="0"` and programmatic checks on change.\n\n3. **Remove or Document Legacy Commented Code:**  \n   Clean the codebase by removing stale commented-out blocks or clearly document their purpose if they must remain temporarily.\n\n4. **Centralize API Endpoints:**  \n   Move hardcoded URLs to configuration files or environment variables to improve maintainability and environment flexibility.\n\n5. **Improve User Feedback:**  \n   Implement user-visible error and success notifications during API calls to enhance UX and debugging.\n\n6. **Introduce Automated Tests:**  \n   Add unit and integration tests covering the new loan repayment logic, form validation, and API interactions to reduce manual review effort and increase reliability.\n\n### Focus Areas for Upcoming Week\n\n- Complete the open PR by addressing the critical bugs and suggestions to reach a mergeable state.\n- Collaborate with QA or senior team members to design and implement test coverage.\n- Explore SPA security improvements regarding token storage and handling.\n- Continue monitoring SonarQube reports to maintain zero vulnerabilities and code smells.\n\n---\n\n**Summary:** rhemaangel25 has made clear progress on a pivotal frontend feature with well-structured code but needs to address critical bugs and testing gaps before merging. The overall technical quality is good but can be elevated by improving input validation, error handling, and removing legacy code clutter. Following the outlined recommendations will',
      week_end_date: "2025-12-31T00:00:00",
    },
  ],
  status: "SUCCESS",
};
