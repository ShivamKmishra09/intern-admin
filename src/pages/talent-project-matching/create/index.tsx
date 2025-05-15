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
import CohortSelection, {
  Cohort,
} from "@/components/talent-project-matching/CohortSelection";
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

interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}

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

const CreateWorkflowPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCohort, setSelectedCohort] = useState<Cohort | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    teamStrategy: "balanced",
    resumeWeight: 50,
    assessmentWeight: 50,
  });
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

  const handleSubmit = () => {
    if (!selectedCohort) {
      showToastMessage(ToastType.ERROR, "Please select a cohort");
      return;
    }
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
    // Handle form submission
    console.log({
      ...formData,
      cohort: selectedCohort,
      resumeConfig,
      assessmentConfig,
    });
    showToastMessage(ToastType.SUCCESS, "Workflow created successfully!");
    navigate(routes.tpmWorkflows.path);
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
            {/* Cohort Selection */}
            <div className="space-y-2">
              <Label>Select Cohort</Label>
              <CohortSelection
                selectedCohort={selectedCohort}
                onCohortSelect={setSelectedCohort}
              />
              {selectedCohort && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{selectedCohort.name}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedCohort.description}
                      </p>
                    </div>
                    <TextButton
                      text="Change"
                      onClick={() => setSelectedCohort(null)}
                      className="text-xs"
                    />
                  </div>
                </div>
              )}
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
              <div className="space-y-2">
                <Label>Team Formation Strategy</Label>
                <RadioGroup
                  value={formData.teamStrategy}
                  onValueChange={(value) =>
                    setFormData({ ...formData, teamStrategy: value })
                  }
                  className="space-y-3"
                >
                  <div
                    className={`flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
                      formData.teamStrategy === "similar"
                        ? "border-primary bg-primary/5"
                        : "border-gray-100"
                    }`}
                  >
                    <RadioGroupItem
                      value="similar"
                      id="similar"
                      className="mt-1"
                    />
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
                      formData.teamStrategy === "balanced"
                        ? "border-primary bg-primary/5"
                        : "border-gray-100"
                    }`}
                  >
                    <RadioGroupItem
                      value="balanced"
                      id="balanced"
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="balanced"
                        className="flex flex-col items-start cursor-pointer w-full"
                      >
                        <span className="font-medium text-lg mb-1.5">
                          Balanced Teams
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
              <PrimaryButton onClick={handleSubmit} className="w-full">
                Create Workflow
              </PrimaryButton>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateWorkflowPage;
