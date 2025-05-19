import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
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
import { useNavigate } from "react-router-dom";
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
import { Cohort } from "@/components/talent-project-matching/CohortSelection";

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
  cohort: Cohort;
  onCohortChange: (cohort: Cohort) => void;
}> = ({
  weightConfig,
  resumeConfig,
  assessmentConfig,
  teamStrategy,
  teamSize,
  timestamps,
  status,
  cohort,
}) => {
  const [openModal, setOpenModal] = useState<"resume" | "assessment" | null>(
    null
  );

  return (
    <Card className="shadow-sm mb-6 border-0">
      <CardHeader className="pb-0 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-1.5 rounded">
              <Percent className="text-primary" size={16} />
            </div>
            <div>
              <CardTitle className="text-base">
                Workflow Configuration
              </CardTitle>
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

// Add new type for Project
interface Project {
  id: string;
  name: string;
  description: string;
  skills: string[];
  selected: boolean;
}

// Add ProjectSelectionStep component
const ProjectSelectionStep: React.FC<{
  projects: Project[];
  requiredProjectCount: number;
  onProjectToggle: (projectId: string) => void;
  onNext: () => void;
}> = ({ projects, requiredProjectCount, onProjectToggle, onNext }) => {
  const selectedCount = projects.filter((p) => p.selected).length;

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle className="text-lg">Select Projects for Teams</CardTitle>
        <p className="text-sm text-gray-500">
          Select exactly {requiredProjectCount} projects for the teams
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-medium">
              Selected: {selectedCount}/{requiredProjectCount}
            </span>
          </div>
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  project.selected
                    ? "border-primary bg-primary/5"
                    : "border-gray-100 hover:bg-gray-50"
                }`}
                onClick={() => onProjectToggle(project.id)}
              >
                <div className="flex items-start justify-between">
                  <div>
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
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <PrimaryButton
              onClick={onNext}
              disabled={selectedCount !== requiredProjectCount}
            >
              Continue
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const TpmWorkflowDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [weightConfig, _setWeightConfig] = useState<WeightConfig>({
    resumeWeight: 50,
    assessmentWeight: 50,
  });
  const [teamStrategy, _setTeamStrategy] = useState<"similar" | "balanced">(
    "balanced"
  );
  const [resumeConfig, _setResumeConfig] = useState<ConfigItem[]>([
    {
      name: "Technical Skills",
      weight: 40,
      description: "Evaluation of technical skills and expertise",
    },
    {
      name: "Experience",
      weight: 30,
      description: "Relevant work experience and projects",
    },
    {
      name: "Education",
      weight: 30,
      description: "Academic background and qualifications",
    },
  ]);
  const [assessmentConfig, _setAssessmentConfig] = useState<ConfigItem[]>([
    {
      name: "Problem Solving",
      weight: 40,
      description: "Ability to solve complex problems",
    },
    {
      name: "Technical Knowledge",
      weight: 30,
      description: "Understanding of technical concepts",
    },
    {
      name: "Communication",
      weight: 30,
      description: "Clear communication of solutions",
    },
  ]);
  const [timestamps, _setTimestamps] = useState<WorkflowTimestamps>({
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  const [status, _setStatus] = useState<WorkflowStatus>(
    WorkflowStatus.ASSESSMENTS
  );
  const [selectedCohort, setSelectedCohort] = useState<Cohort>({
    id: "1",
    name: "Frontend Engineers 2024",
    description: "Frontend engineering talents from top tech companies",
    totalTalents: 50,
    createdAt: "2024-03-01",
  });
  const [teamSize, _setTeamSize] = useState<number>(4);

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
              { id: 2, name: "Team B", avgScore: 82, members: 3, skills: [] },
            ]}
            talents={[
              {
                id: 1,
                name: "John Doe",
                resumeScore: 85,
                assessmentScore: 88,
                finalScore: 86.5,
                team: "A",
                skills: [],
              },
              {
                id: 2,
                name: "Jane Smith",
                resumeScore: 82,
                assessmentScore: 81,
                finalScore: 81.5,
                team: "B",
                skills: [],
              },
            ]}
            distribution={[
              { range: "80-85", count: 3, height: "60%", color: "bg-blue-400" },
              { range: "85-90", count: 4, height: "80%", color: "bg-blue-500" },
            ]}
            onNext={() => setCurrentStep(4)}
          />
        );
      case 4:
        return (
          <ProjectSelectionStep
            projects={[
              {
                id: "1",
                name: "E-commerce Platform",
                description:
                  "Build a modern e-commerce platform with React and Node.js",
                skills: ["React", "Node.js", "MongoDB", "Redux"],
                selected: false,
              },
              {
                id: "2",
                name: "Analytics Dashboard",
                description:
                  "Create a real-time analytics dashboard with data visualization",
                skills: ["React", "D3.js", "WebSocket", "TypeScript"],
                selected: false,
              },
              {
                id: "3",
                name: "Mobile App",
                description:
                  "Develop a cross-platform mobile app using React Native",
                skills: ["React Native", "Firebase", "Redux", "Jest"],
                selected: false,
              },
            ]}
            requiredProjectCount={2} // This should match the number of teams
            onProjectToggle={(projectId) => {
              console.log("Project toggled:", projectId);
            }}
            onNext={() => console.log("Projects selected")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-6">
        <TextButton
          text="Back"
          icon={<ArrowLeft size={16} />}
          iconPosition="left"
          onClick={() => navigate(routes.tpmWorkflows.path)}
        />
      </div>

      <WorkflowConfigCard
        weightConfig={weightConfig}
        resumeConfig={resumeConfig}
        assessmentConfig={assessmentConfig}
        teamStrategy={teamStrategy}
        teamSize={teamSize}
        timestamps={timestamps}
        status={status}
        cohort={selectedCohort}
        onCohortChange={setSelectedCohort}
      />

      <StepProgress steps={steps} current={currentStep} />

      {renderStepContent()}

      <div className="flex justify-end gap-4 mt-6">
        <SecondaryButton onClick={() => setCurrentStep(currentStep - 1)}>
          Back
        </SecondaryButton>
        <PrimaryButton onClick={() => setCurrentStep(currentStep + 1)}>
          Next
        </PrimaryButton>
      </div>
    </div>
  );
};

export default TpmWorkflowDetailsPage;
