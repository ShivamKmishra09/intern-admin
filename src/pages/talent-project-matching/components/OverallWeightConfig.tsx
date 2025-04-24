import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Percent,
  AlertTriangle,
  FileText,
  UserCheck,
  ChevronRight,
} from "react-feather";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import TextButton from "@/components/common/buttons/TextButton";
interface WeightConfig {
  resumeWeight: number;
  assessmentWeight: number;
}

interface ConfigItem {
  name: string;
  weight: number;
  description: string;
}

interface OverallWeightConfigProps {
  weightConfig: WeightConfig;
  onWeightChange: (field: keyof WeightConfig, val: number) => void;
  resumeConfig: ConfigItem[];
  assessmentConfig: ConfigItem[];
  onResumeConfigChange: (idx: number, val: number) => void;
  onAssessmentConfigChange: (idx: number, val: number) => void;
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

const OverallWeightConfig: React.FC<OverallWeightConfigProps> = ({
  weightConfig,
  onWeightChange,
  resumeConfig,
  assessmentConfig,
  onResumeConfigChange,
  onAssessmentConfigChange,
}) => (
  <Card className="mt-6">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Percent className="text-primary-dark" size={20} />
        Overall Score Weights
      </CardTitle>
      <CardDescription>
        Define how resume and assessment scores contribute to the final score
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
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
            <DialogTrigger asChild>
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
            <DialogTrigger asChild>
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
          <AlertDescription>Weights must sum to 100%</AlertDescription>
        </Alert>
      )}
    </CardContent>
  </Card>
);

export default OverallWeightConfig;
