import React, {
  useState,
  useRef,
  useCallback,
  ChangeEvent,
  DragEvent,
} from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import {
  UploadCloud,
  FileText,
  UserCheck,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  BarChart2,
  Users,
  Percent,
  DownloadCloud,
  Info,
  ArrowLeft,
} from "react-feather";
import Navbar from "@/components/common/navbar";
import TextButton from "@/components/common/buttons/TextButton";
import routes from "@/routes";
import { useNavigate } from "react-router-dom";
import OverallWeightConfig from "./components/OverallWeightConfig";
import ProcessingStep from "./components/ProcessingStep";
import ResultsOverview from "./components/ResultsOverview";

// --- Types --------------------------------------------------------
interface Team {
  id: number;
  name: string;
  avgScore: number;
  members: number;
  skills: string[];
}
interface Talent {
  id: number;
  name: string;
  resumeScore: number;
  assessmentScore: number;
  finalScore: number;
  team: string;
  skills: string[];
}
interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}
interface WeightConfig {
  resumeWeight: number;
  assessmentWeight: number;
}
interface ProcessingUpdate {
  threshold: number;
  message: string;
}
interface ScoreDistributionItem {
  range: string;
  count: number;
  height: string;
  color: string;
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

// --- File Upload Card ---------------------------------------------
const FileUploadStep: React.FC<{
  file: File | null;
  isDragging: boolean;
  error: string | null;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
}> = ({
  file,
  isDragging,
  error,
  onFileChange,
  onDragOver,
  onDragLeave,
  onDrop,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Card className="overflow-visible">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="text-primary" size={20} />
          Upload Talent Data
        </CardTitle>
        <CardDescription>Upload an Excel sheet (.xlsx / .xls)</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            onDragOver(e);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            onDragLeave(e);
          }}
          onDrop={(e) => {
            e.preventDefault();
            onDrop(e);
          }}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors flex flex-col items-center ${
            isDragging
              ? "border-primary bg-primary-light"
              : "border-gray-300 hover:border-gray-400"
          }`}
        >
          <input
            type="file"
            ref={inputRef}
            onChange={onFileChange}
            accept=".xlsx,.xls"
            className="hidden"
          />
          <UploadCloud className="mx-auto text-primary" size={48} />
          <p className="mt-4 text-sm text-gray-600">
            {file ? file.name : "Drag & drop or click to select"}
          </p>
          {file && (
            <p className="mt-2 text-xs text-green-600 flex items-center justify-center gap-1">
              <CheckCircle size={16} /> {(file.size / 1024).toFixed(1)} KB
            </p>
          )}
          <SecondaryButton className="mt-4">Select File</SecondaryButton>
        </div>
        {error && (
          <Alert variant="destructive" className="mt-4">
            <XCircle className="text-red-600" size={16} />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

// --- Configuration Tabs -------------------------------------------
const ConfigTabs: React.FC<{
  activeTab: "resume" | "assessment";
  setActiveTab: (tab: "resume" | "assessment") => void;
  resumeConfig: ConfigItem[];
  assessmentConfig: ConfigItem[];
  weightConfig: WeightConfig;
  onResumeChange: (idx: number, val: number) => void;
  onAssessmentChange: (idx: number, val: number) => void;
  onWeightChange: (field: keyof WeightConfig, val: number) => void;
  validateWeights: (configs: ConfigItem[]) => boolean;
}> = ({
  activeTab,
  setActiveTab,
  resumeConfig,
  assessmentConfig,
  onResumeChange,
  onAssessmentChange,
  validateWeights,
}) => (
  <Tabs
    value={activeTab}
    onValueChange={(v) => setActiveTab(v as "resume" | "assessment")}
  >
    <TabsList className="grid grid-cols-2 bg-gray-50 rounded-lg p-1 mb-6">
      <TabsTrigger
        value="resume"
        className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:shadow"
      >
        <FileText size={16} /> Resume Weights
      </TabsTrigger>
      <TabsTrigger
        value="assessment"
        className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:shadow"
      >
        <UserCheck size={16} /> Assessment Weights
      </TabsTrigger>
    </TabsList>

    <TabsContent value="resume">
      <Card>
        <CardHeader>
          <CardTitle>Resume Evaluation</CardTitle>
          <CardDescription>Total must equal 100%</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {resumeConfig.map((cfg, i) => (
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
                onValueChange={(v) => onResumeChange(i, v[0])}
                className="accent-primary"
              />
              <p className="mt-1 text-xs text-gray-500">{cfg.description}</p>
            </div>
          ))}
          {!validateWeights(resumeConfig) && (
            <Alert variant="destructive" className="mt-2">
              <AlertTriangle className="text-yellow-600" size={16} />
              <AlertTitle>Invalid Total</AlertTitle>
              <AlertDescription>Weights must sum to 100%</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-end">
          <PrimaryButton className="flex items-center gap-2">
            Next <ChevronRight size={16} />
          </PrimaryButton>
        </CardFooter>
      </Card>
    </TabsContent>

    <TabsContent value="assessment">
      <Card>
        <CardHeader>
          <CardTitle>Assessment Evaluation</CardTitle>
          <CardDescription>Total must equal 100%</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {assessmentConfig.map((cfg, i) => (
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
                onValueChange={(v) => onAssessmentChange(i, v[0])}
                className="accent-primary"
              />
              <p className="mt-1 text-xs text-gray-500">{cfg.description}</p>
            </div>
          ))}
          {!validateWeights(assessmentConfig) && (
            <Alert variant="destructive" className="mt-2">
              <AlertTriangle className="text-yellow-600" size={16} />
              <AlertTitle>Invalid Total</AlertTitle>
              <AlertDescription>Weights must sum to 100%</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <SecondaryButton className="flex items-center gap-2">
            <ChevronLeft size={16} /> Back
          </SecondaryButton>
        </CardFooter>
      </Card>
    </TabsContent>
  </Tabs>
);

// --- Navigation Controls ------------------------------------------
const NavigationButtons: React.FC<{
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  disableNext: boolean;
}> = ({ currentStep, totalSteps, onPrev, onNext, disableNext }) => (
  <div className="flex justify-between mt-8">
    {currentStep > 1 ? (
      <SecondaryButton className="flex items-center gap-2" onClick={onPrev}>
        <ChevronLeft size={16} /> Back
      </SecondaryButton>
    ) : (
      <div />
    )}
    {currentStep < totalSteps && (
      <PrimaryButton
        disabled={disableNext}
        className="flex items-center gap-2"
        onClick={onNext}
      >
        Continue <ChevronRight size={16} />
      </PrimaryButton>
    )}
  </div>
);

// --- Main Demo -----------------------------------------------------
const TalentProjectMatchingPage: React.FC = () => {
  // State
  const [currentStep, setCurrentStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const [resumeConfig, setResumeConfig] = useState<ConfigItem[]>([
    { name: "Technical Skills", weight: 30, description: "..." },
    { name: "Work Experience", weight: 40, description: "..." },
    { name: "Education", weight: 20, description: "..." },
    { name: "Projects", weight: 10, description: "..." },
  ]);
  const [assessmentConfig, setAssessmentConfig] = useState<ConfigItem[]>([
    { name: "Technical Assessment", weight: 50, description: "..." },
    { name: "Problem Solving", weight: 30, description: "..." },
    { name: "Communication", weight: 20, description: "..." },
  ]);
  const [weightConfig, setWeightConfig] = useState<WeightConfig>({
    resumeWeight: 40,
    assessmentWeight: 60,
  });

  // Handlers
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setError(null);
    }
  };
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f && (f.type.includes("excel") || f.name.match(/\.(xls|xlsx)$/))) {
      setFile(f);
      setError(null);
    } else {
      setError("Please upload a valid Excel file (.xlsx or .xls)");
    }
  };

  const handleUpload = useCallback(() => {
    if (!file) {
      setError("Please select a file to upload");
      return;
    }
    setUploadProgress(0);
    setCurrentStep(2);
    const uploadInterval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) {
          clearInterval(uploadInterval);
          simulateProcessing();
          return 100;
        }
        return p + 5;
      });
    }, 200);
  }, [file]);

  const simulateProcessing = () => {
    setProcessingProgress(0);
    const procInterval = setInterval(() => {
      setProcessingProgress((p) => {
        if (p >= 100) {
          clearInterval(procInterval);
          setTimeout(() => setCurrentStep(3), 500);
          return 100;
        }
        return p + 2;
      });
    }, 150);
  };

  const handleResumeConfigChange = (idx: number, val: number) => {
    const arr = [...resumeConfig];
    arr[idx].weight = val;
    setResumeConfig(arr);
  };
  const handleAssessmentConfigChange = (idx: number, val: number) => {
    const arr = [...assessmentConfig];
    arr[idx].weight = val;
    setAssessmentConfig(arr);
  };
  const handleWeightConfigChange = (field: keyof WeightConfig, val: number) => {
    setWeightConfig({
      ...weightConfig,
      [field]: val,
      [field === "resumeWeight" ? "assessmentWeight" : "resumeWeight"]:
        100 - val,
    });
  };

  const validateWeights = (configs: ConfigItem[]) =>
    configs.reduce((sum, c) => sum + c.weight, 0) === 100;

  const nextStep = () => {
    if (currentStep === 1) {
      if (!file) {
        setError("Please upload a file before proceeding");
        return;
      }
      handleUpload();
    } else {
      setCurrentStep((s) => Math.min(s + 1, workflowSteps.length));
    }
  };

  const prevStep = () => {
    if (
      currentStep === 2 &&
      (uploadProgress < 100 || processingProgress < 100)
    ) {
      if (window.confirm("Processing in progress. Cancel and go back?")) {
        setCurrentStep(1);
        setUploadProgress(0);
        setProcessingProgress(0);
      }
    } else {
      setCurrentStep((s) => Math.max(s - 1, 1));
    }
  };

  // Mock data
  const processingUpdates: ProcessingUpdate[] = [
    {
      threshold: 20,
      message: `Parsing data from ${file?.name || "uploaded file"}`,
    },
    { threshold: 40, message: `Extracting skills from profiles` },
    { threshold: 60, message: "Applying resume scoring" },
    { threshold: 75, message: "Combining assessment scores" },
    { threshold: 90, message: "Forming balanced teams" },
  ];
  const scoreDistribution: ScoreDistributionItem[] = [
    { range: "60-70", count: 3, height: "30%", color: "bg-blue-200" },
    { range: "70-75", count: 5, height: "50%", color: "bg-blue-300" },
    { range: "75-80", count: 8, height: "80%", color: "bg-blue-400" },
    { range: "80-85", count: 10, height: "100%", color: "bg-blue-500" },
    { range: "85-90", count: 7, height: "70%", color: "bg-blue-600" },
    { range: "90-95", count: 4, height: "40%", color: "bg-blue-700" },
    { range: "95+", count: 2, height: "20%", color: "bg-blue-800" },
  ];
  const mockTeams: Team[] = [
    { id: 1, name: "Team Alpha", avgScore: 87, members: 5, skills: [] },
    { id: 2, name: "Team Beta", avgScore: 82, members: 4, skills: [] },
    { id: 3, name: "Team Gamma", avgScore: 79, members: 6, skills: [] },
    { id: 4, name: "Team Delta", avgScore: 91, members: 3, skills: [] },
  ];
  const mockTalents: Talent[] = [
    {
      id: 1,
      name: "John Doe",
      resumeScore: 85,
      assessmentScore: 88,
      finalScore: 86.5,
      team: "Alpha",
      skills: [],
    },
    {
      id: 2,
      name: "Jane Smith",
      resumeScore: 92,
      assessmentScore: 90,
      finalScore: 91,
      team: "Delta",
      skills: [],
    },
    {
      id: 3,
      name: "Alex Johnson",
      resumeScore: 78,
      assessmentScore: 82,
      finalScore: 80,
      team: "Gamma",
      skills: [],
    },
    {
      id: 4,
      name: "Emily Davis",
      resumeScore: 88,
      assessmentScore: 85,
      finalScore: 86.2,
      team: "Alpha",
      skills: [],
    },
    {
      id: 5,
      name: "Michael Brown",
      resumeScore: 81,
      assessmentScore: 79,
      finalScore: 79.8,
      team: "Beta",
      skills: [],
    },
    {
      id: 6,
      name: "Sarah Wilson",
      resumeScore: 90,
      assessmentScore: 87,
      finalScore: 88.2,
      team: "Delta",
      skills: [],
    },
  ];

  // Configurable workflow steps with components
  const workflowSteps: Step[] = [
    {
      id: 1,
      name: "Upload & Configure",
      description: "Upload data and set weights",
      icon: <FileText size={16} />,
      component: (
        <div className="space-y-6">
          <FileUploadStep
            file={file}
            isDragging={isDragging}
            error={error}
            onFileChange={handleFileChange}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          />

          <OverallWeightConfig
            weightConfig={weightConfig}
            onWeightChange={handleWeightConfigChange}
            resumeConfig={resumeConfig}
            assessmentConfig={assessmentConfig}
            onResumeConfigChange={handleResumeConfigChange}
            onAssessmentConfigChange={handleAssessmentConfigChange}
          />
        </div>
      ),
    },
    {
      id: 2,
      name: "Processing",
      description: "Analyze and match",
      icon: <BarChart2 size={16} />,
      component: (
        <ProcessingStep
          uploadProgress={uploadProgress}
          processingProgress={processingProgress}
          updates={processingUpdates}
        />
      ),
    },
    {
      id: 3,
      name: "Results & Teams",
      description: "View matching results",
      icon: <Users size={16} />,
      component: (
        <ResultsOverview
          teams={mockTeams}
          talents={mockTalents}
          distribution={scoreDistribution}
        />
      ),
    },
  ];

  // Render step content based on current step
  const renderStepContent = () => {
    const step = workflowSteps.find((step) => step.id === currentStep);
    return step?.component;
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 space-y-8 w-full max-w-[1400px] mx-auto">
        <TextButton
          icon={<ArrowLeft size={16} className="text-primary" />}
          text="Back to Sandbox"
          onClick={() => navigate(routes.sandbox.path)}
        />
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            Talent Project Matching
          </h2>
          <Badge>Demo</Badge>
        </div>

        <StepProgress steps={workflowSteps} current={currentStep} />

        {renderStepContent()}

        <NavigationButtons
          currentStep={currentStep}
          totalSteps={workflowSteps.length}
          onPrev={prevStep}
          onNext={nextStep}
          disableNext={currentStep === 2 && processingProgress < 100}
        />
      </div>
    </div>
  );
};

export default TalentProjectMatchingPage;
