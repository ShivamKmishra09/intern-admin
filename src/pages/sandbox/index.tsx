import React, { useState } from "react";
import { Feature } from "@/constraints/types/sandbox";
import SandboxHeader from "./components/SandboxHeader";
import DeveloperInfo from "./components/DeveloperInfo";
import FeatureTabs from "./components/FeatureTabs";
import FeatureDetail from "./components/FeatureDetail";
import MioCopilot from "./components/mio/MioCopilot";
import { Navigate } from "react-router-dom";
import routes from "@/routes";

// Remove all local component declarations (FeatureCard, FeatureList, FeatureTabs, FeatureDetail, etc.)
// and keep only the Sandbox component

const Sandbox: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const features: Feature[] = [
    {
      id: "mio-copilot",
      title: "Mio Copilot",
      description: "AI-powered assistant for workflow automation and insights",
      status: "experimental",
      component: MioCopilot,
    },
    {
      id: "tpm-demo",
      title: "Talent Project Matching Demo",
      description: "Next-generation team creator & project matcher",
      status: "demo" as const,
      component: () => <Navigate to={routes.tpmWorkflows.generate()} />,
    },
    {
      id: "github-visualizations",
      title: "GitHub Visualizations",
      description: "Interactive repository metrics and activity dashboard",
      status: "experimental",
      component: () => (
        <div className="p-6 text-center text-muted-foreground">
          GitHub Visualizations coming soon...
        </div>
      ),
    },
  ];

  const activeFeature = features.find((f) => f.id === selectedFeature);

  return (
    <div className="container mx-auto py-8 space-y-8">
      <SandboxHeader />
      {selectedFeature ? (
        <FeatureDetail
          feature={activeFeature}
          onBack={() => setSelectedFeature(null)}
        />
      ) : (
        <div className="space-y-6">
          <FeatureTabs
            features={features}
            onFeatureClick={(id) => setSelectedFeature(id)}
          />
          <DeveloperInfo />
        </div>
      )}
    </div>
  );
};

export default Sandbox;
