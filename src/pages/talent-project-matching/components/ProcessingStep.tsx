import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  BarChart2,
  UploadCloud,
  Info,
  CheckCircle,
  ChevronRight,
  Loader2,
} from "lucide-react";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { cn } from "@/lib/utils";

interface ProcessingUpdate {
  threshold: number;
  message: string;
  duration?: number; // Time to spend on this step (ms)
}

interface ProcessingStepProps {
  updates: ProcessingUpdate[];
  onNext: () => void;
}

const ProcessingStep: React.FC<ProcessingStepProps> = ({ updates, onNext }) => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentUpdateIndex, setCurrentUpdateIndex] = useState(0);
  const [isProcessing, setIsProcessing] = useState(true);

  // Simulate upload progress
  useEffect(() => {
    const uploadInterval = setInterval(() => {
      setUploadProgress((prev) => {
        const next = Math.min(prev + 2, 100);
        if (next === 100) clearInterval(uploadInterval);
        return next;
      });
    }, 50);

    return () => clearInterval(uploadInterval);
  }, []);

  // Start processing after upload completes
  useEffect(() => {
    if (uploadProgress === 100) {
      const processSteps = async () => {
        for (let i = 0; i < updates.length; i++) {
          const step = updates[i];
          const duration = step.duration || 2000; // Default 2s per step
          const startProgress = (i / updates.length) * 100;
          const endProgress = ((i + 1) / updates.length) * 100;
          const incrementInterval =
            duration / ((endProgress - startProgress) * 2); // Smooth progress

          setCurrentUpdateIndex(i);

          // Simulate processing for this step
          await new Promise<void>((resolve) => {
            const interval = setInterval(() => {
              setProcessingProgress((prev) => {
                const next = Math.min(prev + 0.5, endProgress);
                if (next >= endProgress) {
                  clearInterval(interval);
                  resolve();
                }
                return next;
              });
            }, incrementInterval);
          });
        }
        setIsProcessing(false);
      };

      processSteps();
    }
  }, [uploadProgress, updates]);

  const getProgressIndicator = (progress: number) => {
    if (progress === 100) {
      return <CheckCircle className="text-green-600" size={18} />;
    }
    if (progress > 0) {
      return <Loader2 className="animate-spin text-primary" size={18} />;
    }
    return null;
  };

  return (
    <Card className="border-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
          <BarChart2 className="text-primary" size={22} />
          Processing Talent Data
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label className="flex items-center justify-between text-base font-medium">
            <span className="flex items-center gap-2">
              <UploadCloud className="text-primary" size={18} /> Upload Progress
            </span>
            {getProgressIndicator(uploadProgress)}
          </Label>
          <Progress value={uploadProgress} className="h-2.5 rounded-full" />
          <div className="text-sm font-medium text-gray-600 text-right">
            {uploadProgress}%
          </div>
        </div>

        <div className="space-y-3">
          <Label className="flex items-center justify-between text-base font-medium">
            <span className="flex items-center gap-2">
              <BarChart2 className="text-primary" size={18} /> Processing
              Progress
            </span>
            {getProgressIndicator(processingProgress)}
          </Label>
          <Progress value={processingProgress} className="h-2.5 rounded-full" />
          <div className="text-sm font-medium text-gray-600 text-right">
            {Math.round(processingProgress)}%
          </div>
        </div>

        <div className="bg-primary/5 p-5 rounded-lg border border-primary/10">
          <div className="flex items-center gap-2 mb-5 text-primary font-medium">
            <Info size={20} /> Processing Steps
          </div>
          <ul className="space-y-5">
            {updates.map((update, index) => {
              const isActive = index === currentUpdateIndex && isProcessing;
              const isCompleted = processingProgress > update.threshold;

              return (
                <li
                  key={index}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-md transition-all duration-200",
                    isActive ? "bg-primary/10" : "",
                    isCompleted ? "opacity-100" : "opacity-80"
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle
                      className="text-green-600 mt-0.5 flex-shrink-0"
                      size={20}
                    />
                  ) : isActive ? (
                    <Loader2
                      className="animate-spin text-primary mt-0.5 flex-shrink-0"
                      size={20}
                    />
                  ) : (
                    <div className="w-5 h-5 mt-0.5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                  )}
                  <span
                    className={cn(
                      "text-base",
                      isCompleted
                        ? "text-gray-800 font-medium"
                        : "text-gray-600",
                      isActive ? "font-medium" : ""
                    )}
                  >
                    {update.message}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="flex justify-end pt-4">
        {uploadProgress === 100 && processingProgress === 100 && (
          <PrimaryButton
            onClick={onNext}
            className="flex items-center gap-2 px-6 py-2.5 text-base font-medium transition-transform hover:scale-105"
          >
            View Results <ChevronRight size={18} />
          </PrimaryButton>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProcessingStep;
