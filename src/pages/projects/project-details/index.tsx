import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Flag,
  Github,
  Users,
  Calendar,
  ArrowLeft,
  MessageSquare,
  GitPullRequest,
  GitBranch,
  FileCode,
  AlertTriangle,
  Shield,
  Wrench,
  CheckSquare,
  Video,
  ListChecks,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Eye,
  EyeOff,
  FileCheck,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/common/navbar";
import { useCoreStore } from "@/stores/core-store";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Project,
  PullRequest,
  Milestone,
  MetricCardProps,
  ScrumMeeting,
} from "@/constraints/types/project-types";
import { findProjectById } from "@/mocks/project-mocks";

// Main component
const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    // Fetch project data
    if (projectId) {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        const projectData = findProjectById(projectId);
        setProject(projectData);
        setLoading(false);
      }, 800);
    }
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center mb-6">
            <Button
              variant="ghost"
              className="mr-4"
              onClick={() => navigate("/projects")}
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Projects
            </Button>
            <Skeleton className="h-8 w-64" />
          </div>

          <div className="space-y-6">
            <Skeleton className="h-[300px] w-full" />
            <Skeleton className="h-[400px] w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <p className="mb-6">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate("/projects")}>
            <ArrowLeft size={16} className="mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Button
              variant="ghost"
              className="mr-4"
              onClick={() => navigate("/projects")}
            >
              <ArrowLeft size={16} className="mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {project.name}
              </h1>
              <p className="text-gray-600">Project ID: {project.id}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">
              <Github size={16} className="mr-2" />
              View on GitHub
            </Button>
            <Button>Edit Project</Button>
          </div>
        </div>

        <Tabs
          defaultValue="overview"
          className="space-y-6"
          onValueChange={setActiveTab}
        >
          <TabsList className="mb-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <ProjectOverview project={project} />
          </TabsContent>

          <TabsContent value="team">
            <TeamTab project={project} />
          </TabsContent>

          <TabsContent value="code">
            <CodeTab project={project} />
          </TabsContent>

          <TabsContent value="meetings">
            <MeetingsTab project={project} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectDetails;

// Components
const ProjectOverview: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Project Summary</CardTitle>
          <CardDescription>Key information about the project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Description
              </h3>
              <p className="text-gray-900">{project.description}</p>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Status
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant={
                      project.primaryStatus === "Active"
                        ? "default"
                        : project.primaryStatus === "Completed"
                          ? "secondary"
                          : project.primaryStatus === "On Hold"
                            ? "destructive"
                            : "outline"
                    }
                    className="flex items-center gap-1"
                  >
                    {project.primaryStatus === "Active" && <Clock size={14} />}
                    {project.primaryStatus === "Completed" && (
                      <CheckCircle size={14} />
                    )}
                    {project.primaryStatus === "On Hold" && (
                      <AlertCircle size={14} />
                    )}
                    {project.primaryStatus}
                  </Badge>

                  <Badge variant="outline" className="flex items-center gap-1">
                    <Flag size={14} />
                    {project.secondaryStatus}
                  </Badge>

                  {project.primaryStatus === "Milestone" && (
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      Milestone {project.currentMilestone} of{" "}
                      {project.totalMilestones}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  GitHub Repository
                </h3>
                <a
                  href={`https://${project.githubRepo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1"
                >
                  <Github size={16} />
                  {project.githubRepo}
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Team Size
              </h3>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gray-500" />
                <p className="text-gray-900">{project.teamSize} members</p>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Pull Requests
                </h3>
                <div className="flex items-center gap-2">
                  <GitPullRequest size={16} className="text-gray-500" />
                  <p className="text-gray-900">
                    {project.openPRs} open / {project.closedPRs} closed PRs
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-1">
                  Timeline
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-gray-500" />
                    <p className="text-gray-900">
                      Created:{" "}
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gray-500" />
                    <p className="text-gray-900">
                      Last Updated:{" "}
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Milestones Progress</CardTitle>
          <CardDescription>
            Track the progress of project milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {project.milestones?.map((milestone, index) => (
              <MilestoneItem
                key={milestone.id}
                milestone={milestone}
                index={index}
                totalMilestones={project.milestones?.length || 0}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const MilestoneItem: React.FC<{
  milestone: Milestone;
  index: number;
  totalMilestones: number;
}> = ({ milestone, index, totalMilestones }) => {
  const [expanded, setExpanded] = useState(false);
  const [showSubmissions, setShowSubmissions] = useState(false);

  // Mock data for team member completion status
  const completedMembers = milestone.completedMembers || [];
  const pendingMembers = milestone.pendingMembers || [];

  // Mock data for submissions
  const submissions = milestone.submissions || [];

  // Calculate completion percentage
  const totalMembers = completedMembers.length + pendingMembers.length;
  const completionPercentage =
    totalMembers > 0
      ? Math.round((completedMembers.length / totalMembers) * 100)
      : 0;

  return (
    <div className="space-y-2 border rounded-lg p-4 transition-all duration-200 hover:shadow-md">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-medium text-lg">{milestone.name}</h3>
          <p className="text-sm text-gray-500">{milestone.description}</p>
        </div>
        <Badge
          variant={
            milestone.status === "Completed"
              ? "secondary"
              : milestone.status === "In Progress"
                ? "default"
                : "outline"
          }
          className="text-sm px-3 py-1"
        >
          {milestone.status === "Completed" && (
            <CheckCircle size={14} className="mr-1" />
          )}
          {milestone.status === "In Progress" && (
            <Clock size={14} className="mr-1" />
          )}
          {milestone.status === "Not Started" && (
            <AlertCircle size={14} className="mr-1" />
          )}
          {milestone.status}
        </Badge>
      </div>

      <div className="space-y-1 mt-3">
        <div className="flex justify-between text-sm">
          <span className="flex items-center">
            <UserCheck size={16} className="mr-2 text-gray-500" />
            {completedMembers.length} of {totalMembers} team members completed
          </span>
          <span className="font-medium">{completionPercentage}%</span>
        </div>
        <Progress value={completionPercentage} className="h-2" />
      </div>

      <div className="flex gap-3 mt-4">
        <Button
          variant={expanded ? "default" : "outline"}
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="text-xs flex-1 transition-all duration-200"
        >
          {expanded ? (
            <EyeOff size={14} className="mr-2" />
          ) : (
            <Eye size={14} className="mr-2" />
          )}
          {expanded ? "Hide Team Details" : "View Team Details"}
        </Button>

        <Button
          variant={showSubmissions ? "default" : "outline"}
          size="sm"
          onClick={() => setShowSubmissions(!showSubmissions)}
          className="text-xs flex-1 transition-all duration-200"
          disabled={submissions.length === 0}
        >
          {showSubmissions ? (
            <ChevronUp size={14} className="mr-2" />
          ) : (
            <FileCheck size={14} className="mr-2" />
          )}
          {submissions.length > 0
            ? `${showSubmissions ? "Hide" : "View"} Submissions (${submissions.length})`
            : "No Submissions"}
        </Button>
      </div>

      {expanded && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-100 animate-fadeIn">
          <h4 className="text-sm font-medium mb-3 flex items-center">
            <Users size={16} className="mr-2 text-gray-600" />
            Team Member Status
          </h4>

          {completedMembers.length > 0 && (
            <div className="mb-4">
              <h5 className="text-xs font-medium text-green-600 mb-2 flex items-center">
                <CheckCircle size={14} className="mr-1" />
                Completed ({completedMembers.length})
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {completedMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-green-50 rounded-md border border-green-100 hover:bg-green-100 transition-colors"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-[10px] bg-green-200 text-green-700">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs flex-1 truncate">
                      {member.name}
                    </span>
                    <CheckCircle
                      size={14}
                      className="text-green-500 ml-auto flex-shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {pendingMembers.length > 0 && (
            <div>
              <h5 className="text-xs font-medium text-amber-600 mb-2 flex items-center">
                <Clock size={14} className="mr-1" />
                Pending ({pendingMembers.length})
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {pendingMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-amber-50 rounded-md border border-amber-100 hover:bg-amber-100 transition-colors"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-[10px] bg-amber-200 text-amber-700">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs flex-1 truncate">
                      {member.name}
                    </span>
                    <Clock
                      size={14}
                      className="text-amber-500 ml-auto flex-shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {showSubmissions && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-100 animate-fadeIn">
          <h4 className="text-sm font-medium mb-3 flex items-center">
            <FileCheck size={16} className="mr-2 text-gray-600" />
            Milestone Submissions ({submissions.length})
          </h4>

          {submissions.length > 0 ? (
            <div className="space-y-3">
              {submissions.map((submission, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white border rounded-md hover:shadow-sm transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <h5 className="font-medium text-sm">{submission.title}</h5>
                    <Badge variant="outline" className="text-xs">
                      <Calendar size={12} className="mr-1" />
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </Badge>
                  </div>

                  <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <Avatar className="h-4 w-4 mr-1">
                      <AvatarFallback className="text-[8px]">
                        {submission.submittedBy
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    Submitted by {submission.submittedBy}
                  </p>

                  {submission.description && (
                    <p className="text-sm mt-2 text-gray-700 bg-gray-50 p-2 rounded-md">
                      {submission.description}
                    </p>
                  )}

                  <div className="flex gap-2 mt-3">
                    {submission.pdfUrl && (
                      <Button size="sm" variant="outline" className="text-xs">
                        <FileText size={14} className="mr-1" />
                        View PDF
                      </Button>
                    )}

                    {submission.externalUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs"
                        asChild
                      >
                        <a
                          href={submission.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={14} className="mr-1" />
                          External Link
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-white rounded-md border">
              <FileText size={24} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm text-gray-500">No submissions yet</p>
            </div>
          )}
        </div>
      )}

      {index < totalMilestones - 1 && <Separator className="my-4" />}
    </div>
  );
};

const TeamTab: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Team</CardTitle>
        <CardDescription>Members working on this project</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.team?.map((member) => (
            <Card key={member.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{member.name}</h3>
                    <p className="text-sm text-gray-500">{member.role}</p>
                    <p className="text-xs text-gray-400">{member.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const CodeTab: React.FC<{ project: Project }> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>GitHub Integration</CardTitle>
          <CardDescription>Pull requests and code analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="open"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as "open" | "closed")}
          >
            <TabsList className="mb-4">
              <TabsTrigger value="open">
                Open PRs ({project.openPRs})
              </TabsTrigger>
              <TabsTrigger value="closed">
                Closed PRs ({project.closedPRs})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open">
              <div className="space-y-4">
                {project.pullRequests
                  ?.filter((pr) => pr.status === "Open")
                  .map((pr) => (
                    <PullRequestCard key={pr.id} pullRequest={pr} />
                  ))}
                {project.pullRequests?.filter((pr) => pr.status === "Open")
                  .length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <GitPullRequest
                      size={48}
                      className="mx-auto mb-4 opacity-30"
                    />
                    <p>No open pull requests</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="closed">
              <div className="space-y-4">
                {project.pullRequests
                  ?.filter((pr) => pr.status !== "Open")
                  .map((pr) => (
                    <PullRequestCard key={pr.id} pullRequest={pr} />
                  ))}
                {project.pullRequests?.filter((pr) => pr.status !== "Open")
                  .length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <GitPullRequest
                      size={48}
                      className="mx-auto mb-4 opacity-30"
                    />
                    <p>No closed pull requests</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

const PullRequestCard: React.FC<{ pullRequest: PullRequest }> = ({
  pullRequest,
}) => {
  const [expanded, setExpanded] = useState(false);

  const llmAnalysis = pullRequest.llmAnalysis?.metadata;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between">
          <div>
            <div className="flex items-center gap-2">
              <GitPullRequest
                size={16}
                className={
                  pullRequest.status === "Open"
                    ? "text-green-500"
                    : "text-purple-500"
                }
              />
              <CardTitle className="text-base">
                <a
                  href={pullRequest.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  #{pullRequest.number} {pullRequest.title}
                </a>
              </CardTitle>
            </div>
            <CardDescription>
              Created by {pullRequest.author} on{" "}
              {new Date(pullRequest.createdAt).toLocaleDateString()}
            </CardDescription>
          </div>
          <Badge
            variant={
              pullRequest.status === "Open"
                ? "default"
                : pullRequest.status === "Merged"
                  ? "secondary"
                  : "outline"
            }
          >
            {pullRequest.status}
          </Badge>
        </div>
      </CardHeader>

      {llmAnalysis && (
        <CardContent>
          <Button
            variant="ghost"
            className="w-full justify-between mb-2"
            onClick={() => setExpanded(!expanded)}
          >
            <span>LLM Analysis</span>
            <span>{expanded ? "Hide" : "Show"}</span>
          </Button>

          {expanded && (
            <div className="space-y-4 mt-2 p-4 bg-gray-50 rounded-md">
              <div>
                <h4 className="text-sm font-medium mb-2">
                  Code Quality Metrics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <MetricCard
                    icon={<AlertTriangle size={16} />}
                    label="Bugs"
                    value={
                      llmAnalysis.llm_metrics.find((m) => m.metric === "bugs")
                        ?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find((m) => m.metric === "bugs")
                        ?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<FileCode size={16} />}
                    label="Code Smells"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "code_smells"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "code_smells"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Shield size={16} />}
                    label="Security Rating"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "security_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "security_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<Wrench size={16} />}
                    label="Maintainability"
                    value={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.value || "0"
                    }
                    good={
                      llmAnalysis.llm_metrics.find(
                        (m) => m.metric === "maintainability_rating"
                      )?.bestValue || false
                    }
                  />
                  <MetricCard
                    icon={<CheckSquare size={16} />}
                    label="Review Effort"
                    value={`${llmAnalysis.llm_summary.estimated_effort_to_review} hrs`}
                    good={
                      llmAnalysis.llm_summary.estimated_effort_to_review < 4
                    }
                  />
                  <MetricCard
                    icon={<AlertCircle size={16} />}
                    label="Security Concerns"
                    value={llmAnalysis.llm_summary.security_concerns}
                    good={llmAnalysis.llm_summary.security_concerns === "No"}
                  />
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">
                  Key Issues to Review
                </h4>
                <div className="space-y-3">
                  {llmAnalysis.llm_summary.key_issues_to_review.map(
                    (issue, index) => (
                      <div
                        key={index}
                        className="p-3 bg-white border rounded-md"
                      >
                        <div className="flex justify-between">
                          <h5 className="font-medium text-sm">
                            {issue.issue_header}
                          </h5>
                          <span className="text-xs text-gray-500">
                            {issue.relevant_file} (L{issue.start_line}-
                            {issue.end_line})
                          </span>
                        </div>
                        <p className="text-sm mt-1">{issue.issue_content}</p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Overall Summary</h4>
                <p className="text-sm">{llmAnalysis.overall_summary}</p>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

const MetricCard: React.FC<MetricCardProps> = ({
  icon,
  label,
  value,
  good,
}) => {
  return (
    <div
      className={`p-3 rounded-md border flex items-center gap-2 ${good ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"}`}
    >
      <div className={good ? "text-green-500" : "text-gray-500"}>{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p
          className={`font-medium ${good ? "text-green-700" : "text-gray-700"}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

const MeetingsTab: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Scrum Meetings</CardTitle>
        <CardDescription>Recent team meetings and discussions</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-6">
            {project.scrumMeetings?.map((meeting) => (
              <Card key={meeting.id} className="border border-gray-200">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base">
                        {meeting.title}
                      </CardTitle>
                      <CardDescription>
                        {new Date(meeting.date).toLocaleDateString()} •{" "}
                        {meeting.startTime} - {meeting.endTime}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1"
                    >
                      <Video size={14} />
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
                      <p className="text-sm text-gray-700">{meeting.summary}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                        <ListChecks size={16} className="text-gray-500" />
                        Action Items
                      </h4>
                      <ul className="space-y-2">
                        {meeting.actionItems.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm"
                          >
                            <CheckSquare
                              size={16}
                              className="text-green-500 mt-0.5"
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
                            <Avatar className="h-5 w-5 mr-1">
                              <AvatarFallback className="text-[10px]">
                                {participant.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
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
              <div className="text-center py-12 text-gray-500">
                <MessageSquare size={48} className="mx-auto mb-4 opacity-30" />
                <p>No scrum meetings recorded yet</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
