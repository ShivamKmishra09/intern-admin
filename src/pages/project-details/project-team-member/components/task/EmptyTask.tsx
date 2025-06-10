import React from "react";
import { CheckCircle } from "lucide-react";

const EmptyTaskPlanner: React.FC<{}> = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <CheckCircle size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No tasks found</p>
    <p className="text-sm mt-1">Team tasks will appear here once assigned</p>
  </div>
);

export default EmptyTaskPlanner;
