import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { BarChart2, UploadCloud, Info, CheckCircle } from "lucide-react";

interface ProcessingUpdate {
  threshold: number;
  message: string;
}

// --- Processing Card ----------------------------------------------
const ProcessingStep: React.FC<{
  uploadProgress: number;
  processingProgress: number;
  updates: ProcessingUpdate[];
}> = ({ uploadProgress, processingProgress, updates }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <BarChart2 size={20} />
        Processing Talent Data
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      <div>
        <Label className="flex items-center gap-2">
          <UploadCloud /> Upload Progress
        </Label>
        <Progress value={uploadProgress} className="h-2 rounded" />
      </div>
      <div>
        <Label className="flex items-center gap-2">
          <BarChart2 /> Processing Progress
        </Label>
        <Progress value={processingProgress} className="h-2 rounded" />
      </div>
      <div className="bg-primary-light p-4 rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-primary-dark">
          <Info size={18} /> Updates
        </div>
        <ul className="space-y-2 text-sm text-primary-dark">
          {updates
            .filter((u) => processingProgress > u.threshold)
            .map((u, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="text-green-600 mt-1" size={18} />
                <span>{u.message}</span>
              </li>
            ))}
        </ul>
      </div>
    </CardContent>
  </Card>
);

export default ProcessingStep;
