import React, { useState, ChangeEvent, useRef } from "react";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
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
  Trash2,
  Plus,
  Upload,
  X,
} from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import routes from "@/routes";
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
import { createWorkflow, getWorkflowUploadUrl } from "@/services/tpm-service";
import { uploadFileToUrl } from "@/services/core-service";
import {
  CreateWorkflowPayload,
  TeamFormationMethod,
  ResumeCompetencyConfig,
  AssessmentSectionConfig,
} from "@/constraints/types/tpm-types";
import { Progress } from "@/components/ui/progress";
import { formatFileSize } from "@/utils/file-utils";

const WeightConfigModal: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  configs: ResumeCompetencyConfig[] | AssessmentSectionConfig[];
  onConfigChange: (idx: number, val: number) => void;
  onAddConfig: () => void;
  onRemoveConfig: (idx: number) => void;
  onUpdateConfig: (idx: number, field: string, value: string) => void;
  assessmentName?: string;
  onAssessmentNameChange?: (name: string) => void;
}> = ({
  title,
  description,
  icon,
  configs,
  onConfigChange,
  onAddConfig,
  onRemoveConfig,
  onUpdateConfig,
  assessmentName,
  onAssessmentNameChange,
}) => {
  const totalWeight = configs.reduce((sum, cfg) => sum + cfg.weight, 0);
  const [configToDelete, setConfigToDelete] = useState<number | null>(null);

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
        {title.includes("Assessment") && (
          <div className="space-y-2">
            <Label>Assessment Name</Label>
            <Input
              value={assessmentName}
              onChange={(e) => onAssessmentNameChange?.(e.target.value)}
              placeholder="Enter assessment name"
              className="mb-4"
            />
          </div>
        )}
        {configs.map((cfg, i) => (
          <div
            key={i}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1 mr-4">
                <Input
                  value={cfg.name}
                  onChange={(e) => onUpdateConfig(i, "name", e.target.value)}
                  placeholder="Enter name"
                  className="mb-2"
                />
                {"expectations" in cfg && (
                  <Textarea
                    value={cfg.expectations}
                    onChange={(e) =>
                      onUpdateConfig(i, "expectations", e.target.value)
                    }
                    placeholder="Enter expectations"
                    className="text-sm"
                  />
                )}
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{cfg.weight}%</Badge>
                <button
                  onClick={() => setConfigToDelete(i)}
                  className="p-1.5 hover:bg-red-50 rounded-full text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove this item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <Slider
              value={[cfg.weight]}
              min={0}
              max={100}
              step={5}
              onValueChange={(v) => onConfigChange(i, v[0])}
              className="accent-primary"
            />
          </div>
        ))}
        <button
          onClick={onAddConfig}
          className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-gray-500 hover:text-primary flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          Add New {title.includes("Resume") ? "Competency" : "Section"}
        </button>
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

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={configToDelete !== null}
        onOpenChange={() => setConfigToDelete(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              Remove {title.includes("Resume") ? "Competency" : "Section"}
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this{" "}
              {title.includes("Resume") ? "competency" : "section"}? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <TextButton text="Cancel" onClick={() => setConfigToDelete(null)} />
            <PrimaryButton
              onClick={() => {
                if (configToDelete !== null) {
                  onRemoveConfig(configToDelete);
                  setConfigToDelete(null);
                }
              }}
              className="bg-red-500 hover:bg-red-600"
            >
              Remove
            </PrimaryButton>
          </div>
        </DialogContent>
      </Dialog>
    </DialogContent>
  );
};

const validationSchema = yup.object().shape({
  name: yup
    .string()
    .required("Workflow name is required")
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name must not exceed 100 characters"),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),
  teamSize: yup
    .number()
    .required("Team size is required")
    .min(2, "Team size must be at least 2")
    .max(10, "Team size must not exceed 10"),
  teamFormationMethod: yup
    .string()
    .oneOf(["kmeans", "greedy"], "Invalid team formation method")
    .required("Team formation method is required"),
  resumeWeight: yup
    .number()
    .required("Resume weight is required")
    .min(0, "Resume weight must be at least 0")
    .max(100, "Resume weight must not exceed 100"),
  assessmentWeight: yup
    .number()
    .required("Assessment weight is required")
    .min(0, "Assessment weight must be at least 0")
    .max(100, "Assessment weight must not exceed 100"),
  configFile: yup
    .object()
    .shape({
      fileName: yup.string().required("Configuration file is required"),
      fileKey: yup.string().required("File key is required"),
      size: yup.number().required("File size is required"),
    })
    .required("Configuration file is required"),
});

type FormData = yup.InferType<typeof validationSchema>;

const CreateWorkflowPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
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
  const [assessmentName, setAssessmentName] = useState<string>("");

  const {
    register,
    handleSubmit: handleFormSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: "",
      description: "",
      teamSize: 5,
      teamFormationMethod: "kmeans",
      resumeWeight: 30,
      assessmentWeight: 70,
    },
  });

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.name.endsWith(".xlsx")) {
      showToastMessage(ToastType.ERROR, "Please upload an Excel (.xlsx) file");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      showToastMessage(ToastType.ERROR, "File size should be less than 10MB");
      return;
    }

    setSelectedFile(file);
    // Auto-upload after selection
    await handleFileUpload(file);
  };

  const handleFileUpload = async (file?: File) => {
    const fileToUpload = file || selectedFile;
    if (!fileToUpload) return;

    try {
      setIsUploading(true);
      setUploadProgress(0);

      // Get upload URL with filename
      const uploadUrlData = await getWorkflowUploadUrl(fileToUpload.name);
      if (!uploadUrlData) {
        throw new Error("Failed to get upload URL");
      }

      // Upload file
      await uploadFileToUrl(
        uploadUrlData.upload_url,
        fileToUpload,
        (progress: number) => {
          setUploadProgress(progress);
        }
      );

      // Update form data with file info
      setValue("configFile", {
        fileName: fileToUpload.name,
        fileKey: uploadUrlData.file_key,
        size: fileToUpload.size,
      });

      showToastMessage(ToastType.SUCCESS, "File uploaded successfully");
    } catch (error) {
      console.error("Failed to upload file:", error);
      showToastMessage(
        ToastType.ERROR,
        "Failed to upload file. Please try again."
      );
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setValue("configFile", {
      fileName: "",
      fileKey: "",
      size: 0,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (data: FormData) => {
    // Validate component weights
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

    // Validate overall weights
    if (data.resumeWeight + data.assessmentWeight !== 100) {
      showToastMessage(ToastType.ERROR, "Overall weights must sum to 100%");
      return;
    }

    // Validate config file
    if (!data.configFile?.fileKey) {
      showToastMessage(ToastType.ERROR, "Please upload a configuration file");
      return;
    }

    try {
      const payload: CreateWorkflowPayload = {
        name: data.name,
        description: data.description,
        teamSize: data.teamSize,
        teamFormationMethod: data.teamFormationMethod,
        config: {
          resumeEvaluationConfig: {
            resumeWeight: data.resumeWeight,
            competencies: resumeConfig.map((comp) => ({
              name: comp.name,
              expectations: comp.expectations,
              weight: comp.weight,
            })),
          },
          assessmentEvaluationConfig: {
            assessmentWeight: data.assessmentWeight,
            assessmentName: assessmentName,
            sections: assessmentConfig.map((section) => ({
              name: section.name,
              weight: section.weight,
            })),
          },
        },
        configFile: data.configFile,
      };
      await createWorkflow(payload);
      showToastMessage(ToastType.SUCCESS, "Workflow created successfully!");
      navigate(routes.tpmWorkflows.generate());
    } catch (error) {
      console.error("Failed to create workflow:", error);
      showToastMessage(
        ToastType.ERROR,
        "Failed to create workflow. Please try again."
      );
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

  const handleAddResumeConfig = () => {
    setResumeConfig([
      ...resumeConfig,
      {
        name: "New Competency",
        expectations: "Enter expectations",
        weight: 0,
      },
    ]);
  };

  const handleRemoveResumeConfig = (idx: number) => {
    setResumeConfig(resumeConfig.filter((_, i) => i !== idx));
  };

  const handleUpdateResumeConfig = (
    idx: number,
    field: string,
    value: string
  ) => {
    setResumeConfig(
      resumeConfig.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      )
    );
  };

  const handleAddAssessmentConfig = () => {
    setAssessmentConfig([
      ...assessmentConfig,
      {
        name: "New Section",
        weight: 0,
      },
    ]);
  };

  const handleRemoveAssessmentConfig = (idx: number) => {
    setAssessmentConfig(assessmentConfig.filter((_, i) => i !== idx));
  };

  const handleUpdateAssessmentConfig = (
    idx: number,
    field: string,
    value: string
  ) => {
    setAssessmentConfig(
      assessmentConfig.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      )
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
            {/* Basic Information */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Workflow Name</Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="Enter workflow name"
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register("description")}
                  placeholder="Enter workflow description"
                />
                {errors.description && (
                  <p className="text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* File Upload Section */}
            <div className="space-y-4">
              <Label>Configuration File</Label>
              <div className="p-4 bg-gray-50 rounded-lg">
                {!selectedFile ? (
                  <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      accept=".xlsx"
                      className="hidden"
                    />
                    <Upload className="text-gray-400 mb-2" size={24} />
                    <p className="text-sm text-gray-500 mb-2">
                      Drag and drop your Excel file here, or click to browse
                    </p>
                    <TextButton
                      text="Select File"
                      onClick={() => fileInputRef.current?.click()}
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Supported format: .xlsx (max 10MB)
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary" size={20} />
                        <div>
                          <p className="font-medium">{selectedFile.name}</p>
                          <p className="text-sm text-gray-500">
                            {formatFileSize(selectedFile.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="p-1.5 hover:bg-red-50 rounded-full text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    {isUploading && (
                      <div className="space-y-2">
                        <Progress value={uploadProgress} className="h-2" />
                        <p className="text-sm text-gray-500 text-right">
                          {uploadProgress}%
                        </p>
                      </div>
                    )}
                  </div>
                )}
                {errors.configFile && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.configFile.message}
                  </p>
                )}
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
                    {...register("teamSize", { valueAsNumber: true })}
                    className="w-24"
                  />
                  <p className="text-sm text-gray-500">
                    Number of talents per team (2-10)
                  </p>
                </div>
                {errors.teamSize && (
                  <p className="text-sm text-red-500">
                    {errors.teamSize.message}
                  </p>
                )}
              </div>

              {/* Team Formation Strategy */}
              <div className="space-y-2">
                <Label>Team Formation Strategy</Label>
                <RadioGroup
                  value={watch("teamFormationMethod")}
                  onValueChange={(value: TeamFormationMethod) =>
                    setValue("teamFormationMethod", value)
                  }
                  className="space-y-3"
                >
                  <div
                    className={`flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
                      watch("teamFormationMethod") === "kmeans"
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
                      watch("teamFormationMethod") === "greedy"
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
                {errors.teamFormationMethod && (
                  <p className="text-sm text-red-500">
                    {errors.teamFormationMethod.message}
                  </p>
                )}
              </div>

              {/* Weights Configuration */}
              <div className="space-y-4">
                <Label>Overall Score Weights</Label>
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <Label>Resume Weight</Label>
                      <Badge variant="secondary">
                        {watch("resumeWeight")}%
                      </Badge>
                    </div>
                    <Slider
                      value={[watch("resumeWeight")]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(v) => {
                        setValue("resumeWeight", v[0]);
                        setValue("assessmentWeight", 100 - v[0]);
                      }}
                      className="accent-primary"
                    />
                    {errors.resumeWeight && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.resumeWeight.message}
                      </p>
                    )}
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
                          onAddConfig={handleAddResumeConfig}
                          onRemoveConfig={handleRemoveResumeConfig}
                          onUpdateConfig={handleUpdateResumeConfig}
                        />
                      </Dialog>
                    </div>
                  </div>

                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <Label>Assessment Weight</Label>
                      <Badge variant="secondary">
                        {watch("assessmentWeight")}%
                      </Badge>
                    </div>
                    <Slider
                      value={[watch("assessmentWeight")]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(v) => {
                        setValue("assessmentWeight", v[0]);
                        setValue("resumeWeight", 100 - v[0]);
                      }}
                      className="accent-primary"
                    />
                    {errors.assessmentWeight && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.assessmentWeight.message}
                      </p>
                    )}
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
                          onAddConfig={handleAddAssessmentConfig}
                          onRemoveConfig={handleRemoveAssessmentConfig}
                          onUpdateConfig={handleUpdateAssessmentConfig}
                          assessmentName={assessmentName}
                          onAssessmentNameChange={setAssessmentName}
                        />
                      </Dialog>
                    </div>
                  </div>

                  {watch("resumeWeight") + watch("assessmentWeight") !==
                    100 && (
                    <Alert variant="destructive">
                      <AlertTriangle className="text-yellow-600" size={16} />
                      <AlertTitle>Invalid Total</AlertTitle>
                      <AlertDescription>
                        Weights must sum to 100% (Current:{" "}
                        {watch("resumeWeight") + watch("assessmentWeight")}%)
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <PrimaryButton
                onClick={handleFormSubmit(onSubmit)}
                className="w-full"
                disabled={isSubmitting || isUploading}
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
