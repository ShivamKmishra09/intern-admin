import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import {
  BarChart2,
  Users,
  ArrowLeft,
  Percent,
  UserCheck,
  Clock,
  RefreshCw,
  FileText,
  X,
} from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import ProcessingStep from "./components/ProcessingStep";
import ResultsOverview from "./components/ResultsOverview";
import AssessmentInvitationStep from "./components/AssessmentInvitationStep";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getReadableTimeDifference } from "@/utils/date-utils";
import { WorkflowStatus } from "@/constraints/enums/tpm-enums";
import {
  getWorkflowStatusColor,
  getWorkflowStatusLabel,
} from "@/static/content/tpm-content";
import { getWorkflowById } from "@/services/tpm-service";
import { TpmCohort, TpmWorkflow } from "@/constraints/types/tpm-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// --- Types --------------------------------------------------------

interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}

interface WeightConfig {
  resumeWeight: number;
  assessmentWeight: number;
}

interface WorkflowTimestamps {
  createdAt: string;
  updatedAt: string;
}

interface Step {
  id: number;
  name: string;
  description?: string;
  icon?: React.ReactNode;
  component?: React.ReactNode;
}

interface Talent {
  id: number;
  name: string;
  resumeScore: number;
  assessmentScore: number;
  finalScore: number;
  allottedTeam: string;
  team: string;
  skills: string[];
}

// --- Step Indicator ------------------------------------------------
const StepProgress: React.FC<{ steps: Step[]; current: number }> = ({
  steps,
  current,
}) => (
  <div className="flex justify-between mb-8">
    {steps.map((step) => (
      <div key={step.id} className="flex-1 px-2">
        <div className="relative">
          <div
            className={`w-full h-1 rounded-full ${
              current > step.id ? "bg-green-500" : "bg-gray-200"
            }`}
          />
          <div
            className={`absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center ${
              current > step.id
                ? "bg-green-500 text-white"
                : current === step.id
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
            }`}
          >
            {current > step.id ? <UserCheck size={16} /> : step.icon || step.id}
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-gray-700">{step.name}</p>
          {step.description && (
            <p className="text-xs text-gray-500">{step.description}</p>
          )}
        </div>
      </div>
    ))}
  </div>
);

// --- Main Demo -----------------------------------------------------
const WorkflowConfigCard: React.FC<{
  weightConfig: WeightConfig;
  resumeConfig: ConfigItem[];
  assessmentConfig: ConfigItem[];
  teamStrategy: "similar" | "balanced";
  teamSize: number;
  timestamps: WorkflowTimestamps;
  status: WorkflowStatus;
  cohort: TpmCohort;
  onCohortChange: (cohort: TpmCohort) => void;
  name: string;
  description: string;
}> = ({
  weightConfig,
  resumeConfig,
  assessmentConfig,
  teamStrategy,
  teamSize,
  timestamps,
  status,
  cohort,
  name,
  description,
}) => {
  const [openModal, setOpenModal] = useState<"resume" | "assessment" | null>(
    null
  );

  return (
    <Card className="shadow-sm mb-6 border-0">
      <CardHeader className="pb-0 px-4">
        <div className="space-y-4">
          {/* Workflow Name and Description */}
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{name}</h1>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          </div>

          {/* Status and Timestamps */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-1.5 rounded">
                <Percent className="text-primary" size={16} />
              </div>
              <div>
                <CardTitle className="text-base">Configuration</CardTitle>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="text-gray-400" size={12} />
                    <span className="text-xs text-gray-500">
                      Created{" "}
                      {getReadableTimeDifference(
                        new Date(timestamps.createdAt).getTime()
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RefreshCw className="text-gray-400" size={12} />
                    <span className="text-xs text-gray-500">
                      Updated{" "}
                      {getReadableTimeDifference(
                        new Date(timestamps.updatedAt).getTime()
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <Badge
              variant="outline"
              className={`text-xs ${getWorkflowStatusColor(status)}`}
            >
              {getWorkflowStatusLabel(status)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pt-3">
        <div className="space-y-4">
          {/* Cohort Information */}
          <div className="bg-gray-50/50 p-4 rounded-lg mb-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Users className="text-primary" size={16} />
                  <h3 className="font-medium">{cohort.name}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {cohort.description}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {cohort.totalTalents} talents
                  </Badge>
                  <span className="text-xs text-gray-500">
                    Created {new Date(cohort.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Section */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-gray-50/50 p-3 rounded-lg hover:bg-gray-50/80 transition-colors">
              <div className="flex items-center justify-between h-full">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Users className="text-primary" size={14} />
                    <span className="text-xs font-medium">Team Size</span>
                  </div>
                  <Badge variant="secondary" className="text-xs w-fit">
                    {teamSize} talents
                  </Badge>
                </div>
              </div>
            </div>

            <div className="bg-gray-50/50 p-3 rounded-lg hover:bg-gray-50/80 transition-colors">
              <div className="flex items-center justify-between h-full">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <UserCheck className="text-primary" size={14} />
                    <span className="text-xs font-medium">
                      Resume Evaluation
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-xs w-fit">
                    {weightConfig.resumeWeight}%
                  </Badge>
                </div>
                <TextButton
                  text="View Details"
                  onClick={() => setOpenModal("resume")}
                  className="text-xs hover:text-primary"
                />
              </div>
            </div>

            <div className="bg-gray-50/50 p-3 rounded-lg hover:bg-gray-50/80 transition-colors">
              <div className="flex items-center justify-between h-full">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <UserCheck className="text-primary" size={14} />
                    <span className="text-xs font-medium">Assessment</span>
                  </div>
                  <Badge variant="secondary" className="text-xs w-fit">
                    {weightConfig.assessmentWeight}%
                  </Badge>
                </div>
                <TextButton
                  text="View Details"
                  onClick={() => setOpenModal("assessment")}
                  className="text-xs hover:text-primary"
                />
              </div>
            </div>

            <div className="bg-gray-50/50 p-3 rounded-lg hover:bg-gray-50/80 transition-colors">
              <div className="flex items-center justify-between h-full">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Users className="text-primary" size={14} />
                    <span className="text-xs font-medium">Team Formation</span>
                  </div>
                  <Badge variant="secondary" className="text-xs w-fit">
                    {teamStrategy === "similar"
                      ? "Similar Skills"
                      : "Balanced Teams"}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Component Details Modal */}
      <Dialog open={openModal !== null} onOpenChange={() => setOpenModal(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {openModal === "resume" ? (
                <>
                  <UserCheck className="text-primary" size={16} />
                  Resume Evaluation Components
                </>
              ) : (
                <>
                  <UserCheck className="text-primary" size={16} />
                  Assessment Components
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4 space-y-3">
            {(openModal === "resume" ? resumeConfig : assessmentConfig).map(
              (cfg, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      <span className="text-sm font-medium">{cfg.name}</span>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {cfg.description}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs shrink-0 bg-primary/5"
                    >
                      {cfg.weight}%
                    </Badge>
                  </div>
                </div>
              )
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

// Update Project interface to include team assignment
interface Project {
  id: string;
  name: string;
  description: string;
  skills: string[];
  selected: boolean;
  assignedTeam?: string; // Add team assignment
}

// Update ProjectSelectionStep component
const ProjectSelectionStep: React.FC<{
  projects: Project[];
  requiredProjectCount: number;
  teams: { id: number; name: string }[];
  onProjectToggle: (projectId: string) => void;
  onTeamAssign: (projectId: string, teamName: string | null) => void;
  onNext: () => void;
}> = ({ projects, teams, onProjectToggle, onTeamAssign, onNext }) => {
  const selectedCount = projects.filter((p) => p.selected).length;
  const selectedProjects = projects.filter((p) => p.selected);
  const hasUnassignedProjects = selectedProjects.some((p) => !p.assignedTeam);

  // Disable project selection if we've reached the team count
  const canSelectMore = selectedCount < teams.length;

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle className="text-lg">Select and Assign Projects</CardTitle>
        <p className="text-sm text-gray-500">
          Select and assign projects to {teams.length} teams
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <div className="space-y-1">
              <span className="text-sm font-medium">
                Selected: {selectedCount}/{teams.length} projects
              </span>
              {selectedCount === teams.length && hasUnassignedProjects && (
                <p className="text-xs text-yellow-600">
                  Please assign all selected projects to teams
                </p>
              )}
              {!canSelectMore && (
                <p className="text-xs text-gray-500">
                  Maximum number of projects reached
                </p>
              )}
            </div>
          </div>
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border transition-colors ${
                  project.selected
                    ? "border-primary bg-primary/5"
                    : "border-gray-100 hover:bg-gray-50"
                } ${!project.selected && !canSelectMore ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex-1 ${canSelectMore || project.selected ? "cursor-pointer" : "cursor-not-allowed"}`}
                    onClick={() => canSelectMore && onProjectToggle(project.id)}
                  >
                    <h3 className="font-medium">{project.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.skills.map((skill, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {project.selected && (
                    <div className="w-48 shrink-0 flex items-center gap-2">
                      <Select
                        value={project.assignedTeam || "unassigned"}
                        onValueChange={(value) =>
                          onTeamAssign(
                            project.id,
                            value === "unassigned" ? null : value
                          )
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Assign to team" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unassigned">
                            No assignment
                          </SelectItem>
                          {teams.map((team) => (
                            <SelectItem
                              key={team.id}
                              value={team.name}
                              disabled={selectedProjects.some(
                                (p) =>
                                  p.id !== project.id &&
                                  p.assignedTeam === team.name
                              )}
                            >
                              {team.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {project.assignedTeam && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 shrink-0"
                          onClick={() => onTeamAssign(project.id, null)}
                        >
                          <X size={16} />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <PrimaryButton
              onClick={onNext}
              disabled={selectedCount !== teams.length || hasUnassignedProjects}
            >
              Send Invites
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const TpmWorkflowDetailsPage: React.FC = () => {
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();
  const [workflow, setWorkflow] = useState<TpmWorkflow | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "E-commerce Platform",
      description: "Build a modern e-commerce platform with React and Node.js",
      skills: ["React", "Node.js", "MongoDB", "Redux", "TypeScript"],
      selected: false,
    },
    {
      id: "2",
      name: "Analytics Dashboard",
      description:
        "Create a real-time analytics dashboard with data visualization",
      skills: ["React", "D3.js", "WebSocket", "TypeScript", "Python"],
      selected: false,
    },
    {
      id: "3",
      name: "Mobile App",
      description: "Develop a cross-platform mobile app using React Native",
      skills: ["React Native", "Firebase", "Redux", "Jest", "TypeScript"],
      selected: false,
    },
    {
      id: "4",
      name: "AI-Powered Chatbot",
      description:
        "Build an intelligent chatbot using natural language processing",
      skills: ["Python", "TensorFlow", "NLP", "FastAPI", "Docker"],
      selected: false,
    },
    {
      id: "5",
      name: "Cloud Migration Tool",
      description: "Develop a tool to automate cloud infrastructure migration",
      skills: ["AWS", "Terraform", "Python", "Docker", "Kubernetes"],
      selected: false,
    },
    {
      id: "6",
      name: "Blockchain Explorer",
      description:
        "Create a web application to explore and analyze blockchain data",
      skills: ["Web3.js", "Solidity", "React", "Node.js", "GraphQL"],
      selected: false,
    },
    {
      id: "7",
      name: "IoT Monitoring System",
      description: "Build a real-time monitoring system for IoT devices",
      skills: ["Python", "MQTT", "React", "Node.js", "MongoDB"],
      selected: false,
    },
    {
      id: "8",
      name: "Video Streaming Platform",
      description: "Develop a video streaming platform with adaptive bitrate",
      skills: ["FFmpeg", "Node.js", "React", "WebRTC", "Redis"],
      selected: false,
    },
    {
      id: "9",
      name: "Machine Learning Pipeline",
      description:
        "Create an end-to-end ML pipeline for data processing and model training",
      skills: ["Python", "PyTorch", "Pandas", "Scikit-learn", "Docker"],
      selected: false,
    },
    {
      id: "10",
      name: "Cybersecurity Dashboard",
      description:
        "Build a dashboard for monitoring and analyzing security threats",
      skills: ["Python", "React", "Elasticsearch", "Kibana", "Docker"],
      selected: false,
    },
    {
      id: "11",
      name: "AR/VR Experience",
      description: "Develop an immersive AR/VR experience for education",
      skills: ["Unity", "C#", "3D Modeling", "WebXR", "Blender"],
      selected: false,
    },
    {
      id: "12",
      name: "Microservices Platform",
      description:
        "Create a scalable microservices architecture with service mesh",
      skills: ["Go", "Kubernetes", "gRPC", "Docker", "Istio"],
      selected: false,
    },
  ]);
  const [talents, setTalents] = useState<Talent[]>([
    {
      id: 1,
      name: "John Doe",
      resumeScore: 85,
      assessmentScore: 88,
      finalScore: 86.5,
      allottedTeam: "Team A",
      team: "Team A",
      skills: ["React", "Node.js"],
    },
    {
      id: 2,
      name: "Jane Smith",
      resumeScore: 82,
      assessmentScore: 81,
      finalScore: 81.5,
      allottedTeam: "Team A",
      team: "Team A",
      skills: ["Python", "Django"],
    },
    {
      id: 3,
      name: "Mike Johnson",
      resumeScore: 88,
      assessmentScore: 90,
      finalScore: 89,
      allottedTeam: "Team A",
      team: "Team A",
      skills: ["Java", "Spring"],
    },
    {
      id: 4,
      name: "Sarah Williams",
      resumeScore: 79,
      assessmentScore: 85,
      finalScore: 82,
      allottedTeam: "Team A",
      team: "Team A",
      skills: ["React", "TypeScript"],
    },
    {
      id: 5,
      name: "David Brown",
      resumeScore: 92,
      assessmentScore: 88,
      finalScore: 90,
      allottedTeam: "Team B",
      team: "Team B",
      skills: ["Python", "ML"],
    },
    {
      id: 6,
      name: "Emily Davis",
      resumeScore: 85,
      assessmentScore: 87,
      finalScore: 86,
      allottedTeam: "Team B",
      team: "Team B",
      skills: ["React", "Node.js"],
    },
    {
      id: 7,
      name: "James Wilson",
      resumeScore: 81,
      assessmentScore: 83,
      finalScore: 82,
      allottedTeam: "Team B",
      team: "Team B",
      skills: ["Java", "Android"],
    },
    {
      id: 8,
      name: "Lisa Anderson",
      resumeScore: 87,
      assessmentScore: 89,
      finalScore: 88,
      allottedTeam: "Team B",
      team: "Team B",
      skills: ["Python", "Data Science"],
    },
    {
      id: 9,
      name: "Robert Taylor",
      resumeScore: 84,
      assessmentScore: 86,
      finalScore: 85,
      allottedTeam: "Team C",
      team: "Team C",
      skills: ["React", "GraphQL"],
    },
    {
      id: 10,
      name: "Jennifer Martinez",
      resumeScore: 90,
      assessmentScore: 92,
      finalScore: 91,
      allottedTeam: "Team C",
      team: "Team C",
      skills: ["Java", "Spring"],
    },
    {
      id: 11,
      name: "Michael Thompson",
      resumeScore: 83,
      assessmentScore: 85,
      finalScore: 84,
      allottedTeam: "Team C",
      team: "Team C",
      skills: ["Python", "Django"],
    },
    {
      id: 12,
      name: "Patricia Garcia",
      resumeScore: 86,
      assessmentScore: 88,
      finalScore: 87,
      allottedTeam: "Team C",
      team: "Team C",
      skills: ["React", "TypeScript"],
    },
    {
      id: 13,
      name: "William Robinson",
      resumeScore: 89,
      assessmentScore: 91,
      finalScore: 90,
      allottedTeam: "Team D",
      team: "Team D",
      skills: ["Java", "Spring"],
    },
    {
      id: 14,
      name: "Elizabeth Clark",
      resumeScore: 82,
      assessmentScore: 84,
      finalScore: 83,
      allottedTeam: "Team D",
      team: "Team D",
      skills: ["Python", "ML"],
    },
    {
      id: 15,
      name: "Richard Rodriguez",
      resumeScore: 88,
      assessmentScore: 90,
      finalScore: 89,
      allottedTeam: "Team D",
      team: "Team D",
      skills: ["React", "Node.js"],
    },
    {
      id: 16,
      name: "Susan Lewis",
      resumeScore: 85,
      assessmentScore: 87,
      finalScore: 86,
      allottedTeam: "Team D",
      team: "Team D",
      skills: ["Java", "Android"],
    },
    {
      id: 17,
      name: "Joseph Lee",
      resumeScore: 91,
      assessmentScore: 93,
      finalScore: 92,
      allottedTeam: "Team E",
      team: "Team E",
      skills: ["Python", "Data Science"],
    },
    {
      id: 18,
      name: "Margaret Walker",
      resumeScore: 84,
      assessmentScore: 86,
      finalScore: 85,
      allottedTeam: "Team E",
      team: "Team E",
      skills: ["React", "GraphQL"],
    },
    {
      id: 19,
      name: "Charles Hall",
      resumeScore: 87,
      assessmentScore: 89,
      finalScore: 88,
      allottedTeam: "Team E",
      team: "Team E",
      skills: ["Java", "Spring"],
    },
    {
      id: 20,
      name: "Nancy Allen",
      resumeScore: 83,
      assessmentScore: 85,
      finalScore: 84,
      allottedTeam: "Team E",
      team: "Team E",
      skills: ["Python", "Django"],
    },
    {
      id: 21,
      name: "Thomas Young",
      resumeScore: 90,
      assessmentScore: 92,
      finalScore: 91,
      allottedTeam: "Team F",
      team: "Team F",
      skills: ["React", "TypeScript"],
    },
    {
      id: 22,
      name: "Karen King",
      resumeScore: 86,
      assessmentScore: 88,
      finalScore: 87,
      allottedTeam: "Team F",
      team: "Team F",
      skills: ["Java", "Spring"],
    },
    {
      id: 23,
      name: "Christopher Wright",
      resumeScore: 89,
      assessmentScore: 91,
      finalScore: 90,
      allottedTeam: "Team F",
      team: "Team F",
      skills: ["Python", "ML"],
    },
    {
      id: 24,
      name: "Betty Lopez",
      resumeScore: 85,
      assessmentScore: 87,
      finalScore: 86,
      allottedTeam: "Team F",
      team: "Team F",
      skills: ["React", "Node.js"],
    },
    {
      id: 25,
      name: "Daniel Hill",
      resumeScore: 88,
      assessmentScore: 90,
      finalScore: 89,
      allottedTeam: "Team G",
      team: "Team G",
      skills: ["Java", "Android"],
    },
    {
      id: 26,
      name: "Helen Scott",
      resumeScore: 82,
      assessmentScore: 84,
      finalScore: 83,
      allottedTeam: "Team G",
      team: "Team G",
      skills: ["Python", "Data Science"],
    },
    {
      id: 27,
      name: "Paul Green",
      resumeScore: 91,
      assessmentScore: 93,
      finalScore: 92,
      allottedTeam: "Team G",
      team: "Team G",
      skills: ["React", "GraphQL"],
    },
    {
      id: 28,
      name: "Ruth Adams",
      resumeScore: 87,
      assessmentScore: 89,
      finalScore: 88,
      allottedTeam: "Team G",
      team: "Team G",
      skills: ["Java", "Spring"],
    },
    {
      id: 29,
      name: "Mark Baker",
      resumeScore: 84,
      assessmentScore: 86,
      finalScore: 85,
      allottedTeam: "Team H",
      team: "Team H",
      skills: ["Python", "Django"],
    },
    {
      id: 30,
      name: "Sharon Nelson",
      resumeScore: 90,
      assessmentScore: 92,
      finalScore: 91,
      allottedTeam: "Team H",
      team: "Team H",
      skills: ["React", "TypeScript"],
    },
  ]);

  // Map workflow status to step number
  const getStepFromStatus = (status: WorkflowStatus): number => {
    switch (status) {
      case WorkflowStatus.ASSESSMENTS:
        return 1;
      case WorkflowStatus.PROCESSING:
        return 2;
      case WorkflowStatus.RESULTS:
        return 3;
      case WorkflowStatus.PROJECT_ALLOTMENT:
        return 4;
      case WorkflowStatus.COMPLETED:
        return 4;
      default:
        return 1;
    }
  };

  useEffect(() => {
    const fetchWorkflow = async () => {
      if (!workflowId) {
        showToastMessage(ToastType.ERROR, "Workflow ID not found");
        navigate(routes.tpmWorkflows.path);
        return;
      }

      try {
        const data = await getWorkflowById(workflowId);
        if (data) {
          setWorkflow(data);
          // Set initial step based on workflow status
          setCurrentStep(getStepFromStatus(data.status as WorkflowStatus));
        } else {
          showToastMessage(ToastType.ERROR, "Workflow not found");
          navigate(routes.tpmWorkflows.path);
        }
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Failed to fetch workflow details");
        navigate(routes.tpmWorkflows.path);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWorkflow();
  }, [workflowId, navigate]);

  const handleProjectToggle = (projectId: string) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? { ...project, selected: !project.selected }
          : project
      )
    );
  };

  const handleTeamAssign = (projectId: string, teamName: string | null) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? { ...project, assignedTeam: teamName || undefined }
          : project
      )
    );
  };

  const handleProjectSelection = () => {
    const selectedProjects = projects.filter((p) => p.selected);
    // TODO: Call API to update workflow with selected projects and team assignments
    console.log(
      "Selected projects with teams:",
      selectedProjects.map((p) => ({
        project: p.name,
        team: p.assignedTeam,
      }))
    );
    showToastMessage(ToastType.SUCCESS, "Projects assigned successfully");
  };

  const handleTeamChange = (talentId: number, newTeam: string) => {
    setTalents((prevTalents) =>
      prevTalents.map((talent) =>
        talent.id === talentId ? { ...talent, team: newTeam } : talent
      )
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <GenericSpinner size="lg" />
      </div>
    );
  }

  if (!workflow) {
    return null;
  }

  const steps: Step[] = [
    {
      id: 1,
      name: "Assessment Invites",
      description: "Send assessment invites",
      icon: <UserCheck size={16} />,
    },
    {
      id: 2,
      name: "Process",
      description: "Process and analyze data",
      icon: <BarChart2 size={16} />,
    },
    {
      id: 3,
      name: "Results",
      description: "View matching results",
      icon: <Users size={16} />,
    },
    {
      id: 4,
      name: "Project Selection",
      description: "Select projects for teams",
      icon: <FileText size={16} />,
    },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <AssessmentInvitationStep
            talents={[
              {
                id: 1,
                name: "John Doe",
                email: "john@example.com",
                status: "pending",
              },
              {
                id: 2,
                name: "Jane Smith",
                email: "jane@example.com",
                status: "pending",
              },
            ]}
            onInvite={(ids) => console.log("Inviting:", ids)}
            onCompletionStatusChange={(completed) =>
              console.log("Completed:", completed)
            }
            onNext={() => setCurrentStep(2)}
          />
        );
      case 2:
        return (
          <ProcessingStep
            updates={[
              { threshold: 20, message: "Processing data..." },
              { threshold: 40, message: "Analyzing skills..." },
              { threshold: 60, message: "Calculating scores..." },
              { threshold: 80, message: "Forming teams..." },
              { threshold: 100, message: "Complete!" },
            ]}
            onNext={() => setCurrentStep(3)}
          />
        );
      case 3:
        return (
          <ResultsOverview
            teams={[
              { id: 1, name: "Team A", avgScore: 85, members: 4, skills: [] },
              { id: 2, name: "Team B", avgScore: 84, members: 4, skills: [] },
              { id: 3, name: "Team C", avgScore: 87, members: 4, skills: [] },
              { id: 4, name: "Team D", avgScore: 86, members: 4, skills: [] },
              { id: 5, name: "Team E", avgScore: 85, members: 4, skills: [] },
              { id: 6, name: "Team F", avgScore: 88, members: 4, skills: [] },
              { id: 7, name: "Team G", avgScore: 86, members: 4, skills: [] },
              { id: 8, name: "Team H", avgScore: 88, members: 2, skills: [] },
            ]}
            talents={talents}
            distribution={[
              { range: "80-85", count: 8, height: "40%", color: "bg-blue-400" },
              {
                range: "85-90",
                count: 12,
                height: "60%",
                color: "bg-blue-500",
              },
              {
                range: "90-95",
                count: 10,
                height: "50%",
                color: "bg-blue-600",
              },
            ]}
            onNext={() => setCurrentStep(4)}
            onTeamChange={handleTeamChange}
          />
        );
      case 4:
        return (
          <ProjectSelectionStep
            projects={projects}
            teams={[
              { id: 1, name: "Team A" },
              { id: 2, name: "Team B" },
              { id: 3, name: "Team C" },
              { id: 4, name: "Team D" },
              { id: 5, name: "Team E" },
              { id: 6, name: "Team F" },
              { id: 7, name: "Team G" },
              { id: 8, name: "Team H" },
            ]}
            requiredProjectCount={workflow?.teamSize || 2}
            onProjectToggle={handleProjectToggle}
            onTeamAssign={handleTeamAssign}
            onNext={handleProjectSelection}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <TextButton
          text="Back"
          icon={<ArrowLeft size={16} />}
          iconPosition="left"
          onClick={() => navigate(routes.tpmWorkflows.path)}
        />
      </div>

      <WorkflowConfigCard
        name={workflow.name}
        description={workflow.description}
        weightConfig={{
          resumeWeight: workflow.config.resumeEvaluationConfig.resumeWeight,
          assessmentWeight:
            workflow.config.assessmentEvaluationConfig.assessmentWeight,
        }}
        resumeConfig={workflow.config.resumeEvaluationConfig.competencies.map(
          (comp) => ({
            name: comp.name,
            weight: comp.weight,
            description: comp.expectations,
          })
        )}
        assessmentConfig={workflow.config.assessmentEvaluationConfig.sections.map(
          (section) => ({
            name: section.name,
            weight: section.weight,
            description: "", // Add description if available in the API
          })
        )}
        teamStrategy={
          workflow.teamFormationMethod === "kmeans" ? "similar" : "balanced"
        }
        teamSize={workflow.teamSize}
        timestamps={{
          createdAt: workflow.createdAt,
          updatedAt: workflow.updatedAt,
        }}
        status={workflow.status as WorkflowStatus}
        cohort={{
          id: workflow.cohort.id,
          name: workflow.cohort.name,
          description: workflow.cohort.description,
          totalTalents: workflow.cohort.totalTalents,
          createdAt: workflow.cohort.createdAt,
          updatedAt: workflow.cohort.updatedAt,
        }}
        onCohortChange={() => {}} // Implement if needed
      />

      <StepProgress steps={steps} current={currentStep} />

      {renderStepContent()}
    </div>
  );
};

export default TpmWorkflowDetailsPage;
