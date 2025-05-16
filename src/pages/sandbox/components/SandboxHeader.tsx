import React from "react";
import { Badge } from "@/components/ui/badge";
import { Beaker } from "lucide-react";

const SandboxHeader: React.FC = () => (
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Feature Sandbox</h1>
      <p className="text-gray-600">
        Explore upcoming features and experimental functionality
      </p>
    </div>
    <Badge className="bg-primary-light text-primary flex items-center gap-1">
      <Beaker size={14} />
      <span>Experimental</span>
    </Badge>
  </div>
);

export default SandboxHeader;
