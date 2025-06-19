import React from "react";
import { Code } from "lucide-react";

const EmptyDevelopmentQuality: React.FC = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <Code size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No development quality assessments found</p>
    <p className="text-sm mt-1">
      Quality assessments will appear here once code analysis is completed
    </p>
  </div>
);

export default EmptyDevelopmentQuality;
