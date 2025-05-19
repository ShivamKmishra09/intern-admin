import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code } from "lucide-react";

const DeveloperInfo: React.FC = () => (
  <Card className="border-none bg-white">
    <CardHeader className="pb-3">
      <CardTitle className="flex items-center">
        <Code className="h-5 w-5 mr-2" />
        Developer Information
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-gray-600 mb-4">
        The Sandbox is a space for exploring features that are still in
        development. Features shown here may change or be removed before final
        release.
      </p>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">Experimental</Badge>
        <Badge variant="secondary">Preview</Badge>
        <Badge variant="secondary">Feedback Welcome</Badge>
      </div>
    </CardContent>
  </Card>
);

export default DeveloperInfo;
