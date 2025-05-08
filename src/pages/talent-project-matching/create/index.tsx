import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Users,
  CheckCircle,
  ArrowLeft,
  Percent,
  FileText,
  UserCheck,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import routes from "@/routes";

interface Step {
  id: number;
  name: string;
  description?: string;
  icon?: React.ReactNode;
}

interface WeightConfig {
  resumeWeight: number;
  assessmentWeight: number;
}

interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}

const steps: Step[] = [
  {
    id: 1,
    name: "Basic Information",
    description: "Enter workflow details",
    icon: <CheckCircle size={16} />,
  },
  {
    id: 2,
    name: "Configuration",
    description: "Set weights and competencies",
    icon: <CheckCircle size={16} />,
  },
  {
    id: 3,
    name: "Team Strategy",
    description: "Choose team formation approach",
    icon: <Users size={16} />,
  },
];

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
            {current > step.id ? (
              <CheckCircle size={16} />
            ) : (
              step.icon || step.id
            )}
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

const WeightConfigModal: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  configs: ConfigItem[];
  onConfigChange: (idx: number, val: number) => void;
}> = ({ title, description, icon, configs, onConfigChange }) => {
  const totalWeight = configs.reduce((sum, cfg) => sum + cfg.weight, 0);

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          {icon}
          {title}
        </DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <div className="space-y-4 mt-4">
        {configs.map((cfg, i) => (
          <div
            key={i}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex justify-between items-center mb-2">
              <Label>{cfg.name}</Label>
              <Badge variant="secondary">{cfg.weight}%</Badge>
            </div>
            <Slider
              value={[cfg.weight]}
              min={0}
              max={100}
              step={5}
              onValueChange={(v) => onConfigChange(i, v[0])}
              className="accent-primary"
            />
            <p className="mt-1 text-xs text-gray-500">{cfg.description}</p>
          </div>
        ))}
        {totalWeight !== 100 && (
          <Alert variant="destructive">
            <AlertTriangle className="text-yellow-600" size={16} />
            <AlertTitle>Invalid Total</AlertTitle>
            <AlertDescription>
              Weights must sum to 100% (Current: {totalWeight}%)
            </AlertDescription>
          </Alert>
        )}
      </div>
    </DialogContent>
  );
};

const OverallWeightConfig: React.FC<{
  weightConfig: WeightConfig;
  onWeightChange: (field: keyof WeightConfig, val: number) => void;
  resumeConfig: ConfigItem[];
  assessmentConfig: ConfigItem[];
  onResumeConfigChange: (idx: number, val: number) => void;
  onAssessmentConfigChange: (idx: number, val: number) => void;
}> = ({
  weightConfig,
  onWeightChange,
  resumeConfig,
  assessmentConfig,
  onResumeConfigChange,
  onAssessmentConfigChange,
}) => (
  <Card className="shadow-card border-0">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Percent className="text-primary-dark" size={20} />
        Overall Score Weights
      </CardTitle>
      <CardDescription>
        Define how resume and assessment scores contribute to the final score
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="p-4 bg-primary-light/60 rounded-lg transition-colors">
        <div className="flex justify-between items-center mb-2">
          <Label>Resume Weight</Label>
          <Badge variant="secondary">{weightConfig.resumeWeight}%</Badge>
        </div>
        <Slider
          value={[weightConfig.resumeWeight]}
          min={0}
          max={100}
          step={5}
          onValueChange={(v) => onWeightChange("resumeWeight", v[0])}
          className="accent-primary"
        />
        <div className="mt-2 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            How much the resume evaluation contributes to the final score
          </p>
          <Dialog>
            <DialogTrigger>
              <TextButton
                text="Configure Weights"
                icon={<ChevronRight size={16} className="text-white" />}
                iconPosition="right"
                bgDark
              />
            </DialogTrigger>
            <WeightConfigModal
              title="Resume Evaluation Weights"
              description="Configure how different aspects of the resume contribute to the resume score"
              icon={<FileText className="text-primary" size={20} />}
              configs={resumeConfig}
              onConfigChange={onResumeConfigChange}
            />
          </Dialog>
        </div>
      </div>

      <div className="p-4 bg-primary-light/60 rounded-lg transition-colors">
        <div className="flex justify-between items-center mb-2">
          <Label>Assessment Weight</Label>
          <Badge variant="secondary">{weightConfig.assessmentWeight}%</Badge>
        </div>
        <Slider
          value={[weightConfig.assessmentWeight]}
          min={0}
          max={100}
          step={5}
          onValueChange={(v) => onWeightChange("assessmentWeight", v[0])}
          className="accent-primary"
        />
        <div className="mt-2 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            How much the assessment evaluation contributes to the final score
          </p>
          <Dialog>
            <DialogTrigger>
              <TextButton
                text="Configure Weights"
                icon={<ChevronRight size={16} className="text-white" />}
                iconPosition="right"
                bgDark
              />
            </DialogTrigger>
            <WeightConfigModal
              title="Assessment Evaluation Weights"
              description="Configure how different aspects of the assessment contribute to the assessment score"
              icon={<UserCheck className="text-primary" size={20} />}
              configs={assessmentConfig}
              onConfigChange={onAssessmentConfigChange}
            />
          </Dialog>
        </div>
      </div>

      {weightConfig.resumeWeight + weightConfig.assessmentWeight !== 100 && (
        <Alert variant="destructive" className="mt-2">
          <AlertTriangle className="text-yellow-600" size={16} />
          <AlertTitle>Invalid Total</AlertTitle>
          <AlertDescription>
            Weights must sum to 100% (Current:{" "}
            {weightConfig.resumeWeight + weightConfig.assessmentWeight}%)
          </AlertDescription>
        </Alert>
      )}
    </CardContent>
  </Card>
);

const TeamFormationStrategy: React.FC<{
  strategy: "similar" | "balanced";
  onStrategyChange: (strategy: "similar" | "balanced") => void;
}> = ({ strategy, onStrategyChange }) => (
  <Card className="shadow-card border-0">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Users className="text-primary-dark" size={20} />
        Team Formation Strategy
      </CardTitle>
      <CardDescription>
        Choose how talents should be grouped into teams
      </CardDescription>
    </CardHeader>
    <CardContent>
      <RadioGroup
        value={strategy}
        onValueChange={(value) =>
          onStrategyChange(value as "similar" | "balanced")
        }
        className="space-y-6"
      >
        <div
          className={`flex items-start space-x-3 p-5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
            strategy === "similar"
              ? "border-primary bg-primary-light/30"
              : "border-gray-100"
          }`}
        >
          <RadioGroupItem value="similar" id="similar" className="mt-1.5" />
          <div className="flex-1">
            <Label
              htmlFor="similar"
              className="flex flex-col items-start cursor-pointer w-full"
            >
              <span className="font-medium text-lg mb-1.5">
                Clusters of Similar Scores
              </span>
              <span className="text-sm text-gray-600">
                Group talents with similar skill levels together
              </span>
              <div className="mt-4 flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Users size={16} className="text-blue-600" />
                </div>
                <span className="text-xs font-medium text-blue-600">
                  Creates homogeneous teams
                </span>
              </div>
            </Label>
          </div>
        </div>

        <div
          className={`flex items-start space-x-3 p-5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
            strategy === "balanced"
              ? "border-primary bg-primary-light/30"
              : "border-gray-100"
          }`}
        >
          <RadioGroupItem value="balanced" id="balanced" className="mt-1.5" />
          <div className="flex-1">
            <Label
              htmlFor="balanced"
              className="flex flex-col items-start cursor-pointer w-full"
            >
              <span className="font-medium text-lg mb-1.5">Balanced Teams</span>
              <span className="text-sm text-gray-600">
                Distribute talents evenly across teams to ensure balanced skill
                levels
              </span>
              <div className="mt-4 flex items-center gap-2">
                <div className="bg-green-100 p-2 rounded-full">
                  <Users size={16} className="text-green-600" />
                </div>
                <span className="text-xs font-medium text-green-600">
                  Creates diverse teams with mixed abilities
                </span>
              </div>
            </Label>
          </div>
        </div>
      </RadioGroup>
    </CardContent>
  </Card>
);

const CreateWorkflowPage: React.FC = () => {
  const navigate = useNavigate();
  const [workflowName, setWorkflowName] = useState("");
  const [workflowDescription, setWorkflowDescription] = useState("");
  const [weightConfig, setWeightConfig] = useState<WeightConfig>({
    resumeWeight: 50,
    assessmentWeight: 50,
  });
  const [teamStrategy, setTeamStrategy] = useState<"similar" | "balanced">(
    "balanced"
  );
  const [resumeConfig, setResumeConfig] = useState<ConfigItem[]>([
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
  const [assessmentConfig, setAssessmentConfig] = useState<ConfigItem[]>([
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

  const handleWeightConfigChange = (
    field: keyof WeightConfig,
    value: number
  ) => {
    setWeightConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResumeConfigChange = (idx: number, value: number) => {
    setResumeConfig((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, weight: value } : item))
    );
  };

  const handleAssessmentConfigChange = (idx: number, value: number) => {
    setAssessmentConfig((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, weight: value } : item))
    );
  };

  const handleCreate = () => {
    if (!workflowName.trim()) {
      showToastMessage(ToastType.ERROR, "Please enter a workflow name");
      return;
    }
    if (weightConfig.resumeWeight + weightConfig.assessmentWeight !== 100) {
      showToastMessage(ToastType.ERROR, "Weights must sum to 100%");
      return;
    }
    // Handle workflow creation
    showToastMessage(ToastType.SUCCESS, "Workflow created successfully!");
    navigate(routes.tpmWorkflows.path);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <TextButton
          text="Back"
          icon={<ArrowLeft size={16} />}
          iconPosition="left"
          onClick={() => navigate(routes.tpmWorkflows.path)}
        />
      </div>

      <div className="space-y-6">
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Enter the basic details for your workflow
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Workflow Name</Label>
              <Input
                id="name"
                placeholder="Enter workflow name"
                value={workflowName}
                onChange={(e) => setWorkflowName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Enter workflow description"
                value={workflowDescription}
                onChange={(e) => setWorkflowDescription(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <OverallWeightConfig
          weightConfig={weightConfig}
          onWeightChange={handleWeightConfigChange}
          resumeConfig={resumeConfig}
          assessmentConfig={assessmentConfig}
          onResumeConfigChange={handleResumeConfigChange}
          onAssessmentConfigChange={handleAssessmentConfigChange}
        />

        <TeamFormationStrategy
          strategy={teamStrategy}
          onStrategyChange={setTeamStrategy}
        />
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <SecondaryButton onClick={() => navigate(routes.tpmWorkflows.path)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleCreate}>Create Workflow</PrimaryButton>
      </div>
    </div>
  );
};

export default CreateWorkflowPage;
