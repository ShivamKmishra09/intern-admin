import React, { useState, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  Users,
  FileText,
  UserCheck,
  ChevronRight,
  AlertTriangle,
} from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import routes from "@/routes";
import { Cohort } from "@/components/talent-project-matching/CohortSelection";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
import { defaultCohort } from "@/mocks/tpm-mocks";
import { createWorkflow } from "@/services/tpm-service";
import {
  CreateWorkflowPayload,
  TeamFormationMethod,
  ResumeCompetencyConfig,
  AssessmentSectionConfig,
} from "@/constraints/types/tpm-types";

const WeightConfigModal: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  configs: ResumeCompetencyConfig[] | AssessmentSectionConfig[];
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
            {"expectations" in cfg && (
              <p className="mt-1 text-xs text-gray-500">{cfg.expectations}</p>
            )}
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

const CreateWorkflowPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCohort] = useState<Cohort>(defaultCohort);
  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    teamFormationMethod: TeamFormationMethod;
    resumeWeight: number;
    assessmentWeight: number;
    teamSize: number;
  }>({
    name: "",
    description: "",
    teamFormationMethod: "greedy",
    resumeWeight: 50,
    assessmentWeight: 50,
    teamSize: 4,
  });
  const [resumeConfig, setResumeConfig] = useState<ResumeCompetencyConfig[]>([
    {
      name: "Technical Skills",
      expectations: "Evaluation of technical skills and expertise",
      weight: 40,
    },
    {
      name: "Experience",
      expectations: "Relevant work experience and projects",
      weight: 30,
    },
    {
      name: "Education",
      expectations: "Academic background and qualifications",
      weight: 30,
    },
  ]);
  const [assessmentConfig, setAssessmentConfig] = useState<
    AssessmentSectionConfig[]
  >([
    {
      name: "Problem Solving",
      weight: 40,
    },
    {
      name: "Technical Knowledge",
      weight: 30,
    },
    {
      name: "Communication",
      weight: 30,
    },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (formData.resumeWeight + formData.assessmentWeight !== 100) {
      showToastMessage(ToastType.ERROR, "Overall weights must sum to 100%");
      return;
    }
    const resumeTotal = resumeConfig.reduce((sum, cfg) => sum + cfg.weight, 0);
    const assessmentTotal = assessmentConfig.reduce(
      (sum, cfg) => sum + cfg.weight,
      0
    );
    if (resumeTotal !== 100 || assessmentTotal !== 100) {
      showToastMessage(
        ToastType.ERROR,
        "Component weights must each sum to 100%"
      );
      return;
    }

    try {
      setIsSubmitting(true);
      const payload: CreateWorkflowPayload = {
        name: formData.name,
        description: formData.description,
        cohortId: selectedCohort.id,
        teamSize: formData.teamSize,
        teamFormationMethod: formData.teamFormationMethod,
        config: {
          resumeEvaluationConfig: {
            resumeWeight: formData.resumeWeight,
            competencies: resumeConfig,
          },
          assessmentEvaluationConfig: {
            assessmentWeight: formData.assessmentWeight,
            sections: assessmentConfig,
          },
        },
      };
      await createWorkflow(payload);
      showToastMessage(ToastType.SUCCESS, "Workflow created successfully!");
      navigate(routes.tpmWorkflows.path);
    } catch (error) {
      console.error("Failed to create workflow:", error);
      showToastMessage(
        ToastType.ERROR,
        "Failed to create workflow. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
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

  const handleTeamSizeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setFormData({ ...formData, teamSize: value });
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <div className="mb-6">
        <TextButton
          text="Back"
          icon={<ArrowLeft size={16} />}
          iconPosition="left"
          onClick={() => navigate(routes.tpmWorkflows.path)}
        />
      </div>

      <Card className="shadow-sm border-0">
        <CardHeader>
          <CardTitle>Create New Workflow</CardTitle>
          <CardDescription>
            Set up a new talent project matching workflow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Current Cohort */}
            <div className="space-y-2">
              <Label>Current Cohort</Label>
              <div className="bg-gray-50/50 p-4 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="text-primary" size={16} />
                      <h3 className="font-medium">{selectedCohort.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {selectedCohort.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {selectedCohort.totalTalents} talents
                      </Badge>
                      <span className="text-xs text-gray-500">
                        Created{" "}
                        {new Date(
                          selectedCohort.createdAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Workflow Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter workflow name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Enter workflow description"
                  required
                />
              </div>
            </div>

            {/* Configuration */}
            <div className="space-y-6">
              {/* Team Size */}
              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="teamSize"
                    type="number"
                    min={2}
                    max={10}
                    value={formData.teamSize}
                    onChange={handleTeamSizeChange}
                    className="w-24"
                  />
                  <p className="text-sm text-gray-500">
                    Number of talents per team (2-10)
                  </p>
                </div>
              </div>

              {/* Team Formation Strategy */}
              <div className="space-y-2">
                <Label>Team Formation Strategy</Label>
                <RadioGroup
                  value={formData.teamFormationMethod}
                  onValueChange={(value: TeamFormationMethod) =>
                    setFormData({ ...formData, teamFormationMethod: value })
                  }
                  className="space-y-3"
                >
                  <div
                    className={`flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
                      formData.teamFormationMethod === "kmeans"
                        ? "border-primary bg-primary/5"
                        : "border-gray-100"
                    }`}
                  >
                    <RadioGroupItem
                      value="kmeans"
                      id="kmeans"
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="kmeans"
                        className="flex flex-col items-start cursor-pointer w-full"
                      >
                        <span className="font-medium text-lg mb-1.5">
                          K-Means Clustering
                        </span>
                        <span className="text-sm text-gray-600">
                          Group talents with similar skill levels together using
                          K-Means algorithm
                        </span>
                        <div className="mt-3 flex items-center gap-2">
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
                    className={`flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
                      formData.teamFormationMethod === "greedy"
                        ? "border-primary bg-primary/5"
                        : "border-gray-100"
                    }`}
                  >
                    <RadioGroupItem
                      value="greedy"
                      id="greedy"
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="greedy"
                        className="flex flex-col items-start cursor-pointer w-full"
                      >
                        <span className="font-medium text-lg mb-1.5">
                          Greedy Algorithm
                        </span>
                        <span className="text-sm text-gray-600">
                          Distribute talents evenly across teams to ensure
                          balanced skill levels
                        </span>
                        <div className="mt-3 flex items-center gap-2">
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
              </div>

              {/* Weights Configuration */}
              <div className="space-y-4">
                <Label>Overall Score Weights</Label>
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <Label>Resume Weight</Label>
                      <Badge variant="secondary">
                        {formData.resumeWeight}%
                      </Badge>
                    </div>
                    <Slider
                      value={[formData.resumeWeight]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(v) =>
                        setFormData({
                          ...formData,
                          resumeWeight: v[0],
                          assessmentWeight: 100 - v[0],
                        })
                      }
                      className="accent-primary"
                    />
                    <div className="mt-2 flex justify-between items-center">
                      <p className="text-xs text-gray-500">
                        How much the resume evaluation contributes to the final
                        score
                      </p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <TextButton
                            text="Configure Weights"
                            icon={
                              <ChevronRight className="text-white" size={16} />
                            }
                            iconPosition="right"
                            bgDark
                          />
                        </DialogTrigger>
                        <WeightConfigModal
                          title="Resume Evaluation Weights"
                          description="Configure how different aspects of the resume contribute to the resume score"
                          icon={<FileText className="text-primary" size={20} />}
                          configs={resumeConfig}
                          onConfigChange={handleResumeConfigChange}
                        />
                      </Dialog>
                    </div>
                  </div>

                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <Label>Assessment Weight</Label>
                      <Badge variant="secondary">
                        {formData.assessmentWeight}%
                      </Badge>
                    </div>
                    <Slider
                      value={[formData.assessmentWeight]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(v) =>
                        setFormData({
                          ...formData,
                          assessmentWeight: v[0],
                          resumeWeight: 100 - v[0],
                        })
                      }
                      className="accent-primary"
                    />
                    <div className="mt-2 flex justify-between items-center">
                      <p className="text-xs text-gray-500">
                        How much the assessment evaluation contributes to the
                        final score
                      </p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <TextButton
                            text="Configure Weights"
                            icon={
                              <ChevronRight className="text-white" size={16} />
                            }
                            iconPosition="right"
                            bgDark
                          />
                        </DialogTrigger>
                        <WeightConfigModal
                          title="Assessment Evaluation Weights"
                          description="Configure how different aspects of the assessment contribute to the assessment score"
                          icon={
                            <UserCheck className="text-primary" size={20} />
                          }
                          configs={assessmentConfig}
                          onConfigChange={handleAssessmentConfigChange}
                        />
                      </Dialog>
                    </div>
                  </div>

                  {formData.resumeWeight + formData.assessmentWeight !==
                    100 && (
                    <Alert variant="destructive">
                      <AlertTriangle className="text-yellow-600" size={16} />
                      <AlertTitle>Invalid Total</AlertTitle>
                      <AlertDescription>
                        Weights must sum to 100% (Current:{" "}
                        {formData.resumeWeight + formData.assessmentWeight}%)
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <PrimaryButton
                onClick={handleSubmit}
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Workflow"}
              </PrimaryButton>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateWorkflowPage;
