import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart2,
  Users,
  ArrowLeft,
  Percent,
  UserCheck,
  Clock,
  RefreshCw,
  FileText,
} from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import TalentSelectionStep from "./components/TalentSelectionStep";
import TalentEvaluationStep from "./components/TalentEvaluationStep";
import TeamFormationStep from "./components/TeamFormationStep";
import ProjectAllocationStep from "./components/ProjectAllocationStep";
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
import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

// --- Types --------------------------------------------------------

interface ConfigItem {
  name: string;
  weight: number;
  description?: string;
}

interface WeightConfig {
  resumeWeight: number;
  assessmentWeight: number;
}

interface WorkflowTimestamps {
  createdAt: number;
  updatedAt: number;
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
  email: string;
  skills: string[];
  resumeScore?: number;
  assessmentScore?: number;
  finalScore?: number;
  evaluationStatus?: "pending" | "in_progress" | "completed" | "error";
  errorMessage?: string;
  allottedTeam?: string;
  team?: string;
}

interface Team {
  id: number;
  name: string;
  members: {
    id: number;
    name: string;
    email: string;
    skills: string[];
    finalScore: number;
  }[];
  averageScore: number;
  skills: string[];
}

interface Project {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
  selected: boolean;
  assignedTeam?: string;
}

interface ConfigFile {
  fileName: string;
  fileKey: string;
  size: number;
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
  configFile: ConfigFile;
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
  configFile,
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
                      Created {getReadableTimeDifference(timestamps.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RefreshCw className="text-gray-400" size={12} />
                    <span className="text-xs text-gray-500">
                      Updated {getReadableTimeDifference(timestamps.updatedAt)}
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
          {/* Config File Information */}
          <div className="bg-gray-50/50 p-4 rounded-lg mb-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="text-primary" size={16} />
                  <h3 className="font-medium">Configuration File</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {configFile.fileName}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {(configFile.size / 1024).toFixed(2)} KB
                  </Badge>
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
  requiredSkills: string[];
  selected: boolean;
  assignedTeam?: string; // Add team assignment
}

const TpmWorkflowDetailsPage: React.FC = () => {
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();
  const [workflow, setWorkflow] = useState<TpmWorkflow | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [teams, _setTeams] = useState<Team[]>([
    {
      id: 1,
      name: "Team A",
      members: [],
      averageScore: 0,
      skills: [],
    },
    {
      id: 2,
      name: "Team B",
      members: [],
      averageScore: 0,
      skills: [],
    },
    {
      id: 3,
      name: "Team C",
      members: [],
      averageScore: 0,
      skills: [],
    },
    {
      id: 4,
      name: "Team D",
      members: [],
      averageScore: 0,
      skills: [],
    },
  ]);
  const [projects, _setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "E-commerce Platform",
      description: "Build a modern e-commerce platform with React and Node.js",
      requiredSkills: ["React", "Node.js", "MongoDB", "Redux", "TypeScript"],
      selected: false,
    },
    {
      id: "2",
      name: "Analytics Dashboard",
      description:
        "Create a real-time analytics dashboard with data visualization",
      requiredSkills: ["React", "D3.js", "WebSocket", "TypeScript", "Python"],
      selected: false,
    },
    {
      id: "3",
      name: "Mobile App",
      description: "Develop a cross-platform mobile app using React Native",
      requiredSkills: [
        "React Native",
        "Firebase",
        "Redux",
        "Jest",
        "TypeScript",
      ],
      selected: false,
    },
    {
      id: "4",
      name: "AI-Powered Chatbot",
      description:
        "Build an intelligent chatbot using natural language processing",
      requiredSkills: ["Python", "TensorFlow", "NLP", "FastAPI", "Docker"],
      selected: false,
    },
    {
      id: "5",
      name: "Cloud Migration Tool",
      description: "Develop a tool to automate cloud infrastructure migration",
      requiredSkills: ["AWS", "Terraform", "Python", "Docker", "Kubernetes"],
      selected: false,
    },
    {
      id: "6",
      name: "Blockchain Explorer",
      description:
        "Create a web application to explore and analyze blockchain data",
      requiredSkills: ["Web3.js", "Solidity", "React", "Node.js", "GraphQL"],
      selected: false,
    },
    {
      id: "7",
      name: "IoT Monitoring System",
      description: "Build a real-time monitoring system for IoT devices",
      requiredSkills: ["Python", "MQTT", "React", "Node.js", "MongoDB"],
      selected: false,
    },
    {
      id: "8",
      name: "Video Streaming Platform",
      description: "Develop a video streaming platform with adaptive bitrate",
      requiredSkills: ["FFmpeg", "Node.js", "React", "WebRTC", "Redis"],
      selected: false,
    },
    {
      id: "9",
      name: "Machine Learning Pipeline",
      description:
        "Create an end-to-end ML pipeline for data processing and model training",
      requiredSkills: ["Python", "PyTorch", "Pandas", "Scikit-learn", "Docker"],
      selected: false,
    },
    {
      id: "10",
      name: "Cybersecurity Dashboard",
      description:
        "Build a dashboard for monitoring and analyzing security threats",
      requiredSkills: ["Python", "React", "Elasticsearch", "Kibana", "Docker"],
      selected: false,
    },
    {
      id: "11",
      name: "AR/VR Experience",
      description: "Develop an immersive AR/VR experience for education",
      requiredSkills: ["Unity", "C#", "3D Modeling", "WebXR", "Blender"],
      selected: false,
    },
    {
      id: "12",
      name: "Microservices Platform",
      description:
        "Create a scalable microservices architecture with service mesh",
      requiredSkills: ["Go", "Kubernetes", "gRPC", "Docker", "Istio"],
      selected: false,
    },
  ]);
  const [talents, _setTalents] = useState<Talent[]>([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      skills: ["React", "Node.js"],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      skills: ["Python", "Django"],
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 4,
      name: "Sarah Williams",
      email: "sarah.williams@example.com",
      skills: ["React", "TypeScript"],
    },
    {
      id: 5,
      name: "David Brown",
      email: "david.brown@example.com",
      skills: ["Python", "ML"],
    },
    {
      id: 6,
      name: "Emily Davis",
      email: "emily.davis@example.com",
      skills: ["React", "Node.js"],
    },
    {
      id: 7,
      name: "James Wilson",
      email: "james.wilson@example.com",
      skills: ["Java", "Android"],
    },
    {
      id: 8,
      name: "Lisa Anderson",
      email: "lisa.anderson@example.com",
      skills: ["Python", "Data Science"],
    },
    {
      id: 9,
      name: "Robert Taylor",
      email: "robert.taylor@example.com",
      skills: ["React", "GraphQL"],
    },
    {
      id: 10,
      name: "Jennifer Martinez",
      email: "jennifer.martinez@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 11,
      name: "Michael Thompson",
      email: "michael.thompson@example.com",
      skills: ["Python", "Django"],
    },
    {
      id: 12,
      name: "Patricia Garcia",
      email: "patricia.garcia@example.com",
      skills: ["React", "TypeScript"],
    },
    {
      id: 13,
      name: "William Robinson",
      email: "william.robinson@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 14,
      name: "Elizabeth Clark",
      email: "elizabeth.clark@example.com",
      skills: ["Python", "ML"],
    },
    {
      id: 15,
      name: "Richard Rodriguez",
      email: "richard.rodriguez@example.com",
      skills: ["React", "Node.js"],
    },
    {
      id: 16,
      name: "Susan Lewis",
      email: "susan.lewis@example.com",
      skills: ["Java", "Android"],
    },
    {
      id: 17,
      name: "Joseph Lee",
      email: "joseph.lee@example.com",
      skills: ["Python", "Data Science"],
    },
    {
      id: 18,
      name: "Margaret Walker",
      email: "margaret.walker@example.com",
      skills: ["React", "GraphQL"],
    },
    {
      id: 19,
      name: "Charles Hall",
      email: "charles.hall@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 20,
      name: "Nancy Allen",
      email: "nancy.allen@example.com",
      skills: ["Python", "Django"],
    },
    {
      id: 21,
      name: "Thomas Young",
      email: "thomas.young@example.com",
      skills: ["React", "TypeScript"],
    },
    {
      id: 22,
      name: "Karen King",
      email: "karen.king@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 23,
      name: "Christopher Wright",
      email: "christopher.wright@example.com",
      skills: ["Python", "ML"],
    },
    {
      id: 24,
      name: "Betty Lopez",
      email: "betty.lopez@example.com",
      skills: ["React", "Node.js"],
    },
    {
      id: 25,
      name: "Daniel Hill",
      email: "daniel.hill@example.com",
      skills: ["Java", "Android"],
    },
    {
      id: 26,
      name: "Helen Scott",
      email: "helen.scott@example.com",
      skills: ["Python", "Data Science"],
    },
    {
      id: 27,
      name: "Paul Green",
      email: "paul.green@example.com",
      skills: ["React", "GraphQL"],
    },
    {
      id: 28,
      name: "Ruth Adams",
      email: "ruth.adams@example.com",
      skills: ["Java", "Spring"],
    },
    {
      id: 29,
      name: "Mark Baker",
      email: "mark.baker@example.com",
      skills: ["Python", "Django"],
    },
    {
      id: 30,
      name: "Sharon Nelson",
      email: "sharon.nelson@example.com",
      skills: ["React", "TypeScript"],
    },
  ]);

  // Map workflow status to step number
  const getStepFromStatus = (status: WorkflowStatus): number => {
    switch (status) {
      case WorkflowStatus.CREATED:
        return 1;
      case WorkflowStatus.EVALUATION_IN_PROGRESS:
      case WorkflowStatus.EVALUATION_COMPLETED:
        return 2;
      case WorkflowStatus.TEAM_FORMATION_IN_PROGRESS:
      case WorkflowStatus.TEAM_FORMATION_COMPLETED:
        return 3;
      case WorkflowStatus.PROJECT_ALLOCATION_IN_PROGRESS:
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
        const response = await getWorkflowById(workflowId);
        if (response?.data) {
          setWorkflow(response.data);
          setCurrentStep(
            getStepFromStatus(response.data.status as WorkflowStatus)
          );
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
      name: "Talent Selection",
      description: "Select talents for evaluation",
      icon: <Users size={16} />,
    },
    {
      id: 2,
      name: "Talent Evaluation",
      description: "View evaluation scores and results",
      icon: <BarChart2 size={16} />,
    },
    {
      id: 3,
      name: "Team Formation",
      description: "View formed teams",
      icon: <Users size={16} />,
    },
    {
      id: 4,
      name: "Project Allocation",
      description: "Allocate projects to teams",
      icon: <FileText size={16} />,
    },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <TalentSelectionStep
            talents={talents}
            onEvaluate={(selectedTalents) => {
              // Handle talent evaluation start
              console.log("Evaluating talents:", selectedTalents);
            }}
          />
        );
      case 2:
        return (
          <TalentEvaluationStep
            talents={talents}
            onFormTeams={() => {
              // Handle team formation start
              console.log("Starting team formation");
            }}
          />
        );
      case 3:
        return (
          <TeamFormationStep
            teams={teams}
            onAllocateProjects={() => {
              // Handle project allocation start
              console.log("Starting project allocation");
            }}
          />
        );
      case 4:
        return (
          <ProjectAllocationStep
            teams={teams}
            projects={projects}
            onComplete={() => {
              // Handle workflow completion
              console.log("Workflow completed");
            }}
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
            description: "",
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
        status={workflow.status}
        configFile={{
          fileName: workflow.configFile?.fileName || "No file uploaded",
          fileKey: workflow.configFile?.fileKey || "",
          size: workflow.configFile?.size || 0,
        }}
      />

      <StepProgress steps={steps} current={currentStep} />

      {renderStepContent()}
    </div>
  );
};

export default TpmWorkflowDetailsPage;
