import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  ArrowLeft,
  Beaker,
  Code,
  Lightbulb,
  Rocket,
} from "lucide-react";
import Navbar from "@/components/common/navbar";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import TextButton from "@/components/common/buttons/TextButton";

// Feature Card Component
interface FeatureCardProps {
  title: string;
  description: string;
  status: "concept" | "in-progress" | "experimental" | "demo";
  onClick: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  status,
  onClick,
}) => {
  const statusColors = {
    concept: "bg-purple-50 text-purple-700 border-purple-200",
    "in-progress": "bg-blue-50 text-primary-dark border-blue-200",
    experimental: "bg-amber-50 text-amber-700 border-amber-200",
    demo: "bg-green-50 text-green-700 border-green-200",
  };

  const statusLabels = {
    concept: "Concept",
    "in-progress": "In Progress",
    experimental: "Experimental",
    demo: "Demo Ready",
  };

  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer border-none bg-white"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-medium">{title}</CardTitle>
          <Badge variant="outline" className={statusColors[status]}>
            {statusLabels[status]}
          </Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <SecondaryButton>Explore Feature</SecondaryButton>
      </CardContent>
    </Card>
  );
};

// Demo Content Components
const ExperimentalUI: React.FC = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-lg text-white">
      <h3 className="text-xl font-bold mb-2">New Dashboard Layout</h3>
      <p>Exploring a more intuitive and customizable dashboard experience.</p>
    </div>
    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
      <p className="text-gray-500">UI Prototype Placeholder</p>
    </div>
  </div>
);

const APIIntegrations: React.FC = () => (
  <div className="space-y-4">
    <div className="border border-gray-200 rounded-lg p-4">
      <h3 className="text-lg font-medium mb-2">GitHub Integration</h3>
      <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
        {`// Example API response
{
  "repo": "acme/project-x",
  "open_issues": 12,
  "pull_requests": 5,
  "contributors": 8,
  "last_commit": "2023-04-15T10:23:45Z"
}`}
      </pre>
    </div>
    <div className="border border-gray-200 rounded-lg p-4">
      <h3 className="text-lg font-medium mb-2">Jira Integration</h3>
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
        <div className="flex">
          <AlertCircle className="h-5 w-5 text-yellow-400 mr-2" />
          <p className="text-sm text-yellow-700">
            This integration is still in development. Check back soon!
          </p>
        </div>
      </div>
    </div>
  </div>
);

const AnalyticsDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { label: "Active Projects", value: "24", change: "+12%" },
        { label: "Team Utilization", value: "78%", change: "+5%" },
        { label: "Delivery Rate", value: "92%", change: "-2%" },
      ].map((stat, i) => (
        <Card key={i} className="border-none bg-white">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <div className="flex items-baseline justify-between mt-2">
              <h4 className="text-2xl font-bold">{stat.value}</h4>
              <span
                className={`text-xs ${
                  stat.change.startsWith("+")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
      <p className="text-gray-500">Analytics Visualization Placeholder</p>
    </div>
  </div>
);

const AIFeatures: React.FC = () => (
  <div className="space-y-4">
    <Card className="border-none bg-white">
      <CardHeader>
        <CardTitle>AI Project Recommendations</CardTitle>
        <CardDescription>
          Smart suggestions based on team skills and availability
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {[
            "Resource allocation optimization",
            "Team composition suggestions",
            "Risk prediction and mitigation",
            "Automated status reporting",
          ].map((feature, i) => (
            <div key={i} className="flex items-center p-2 bg-gray-50 rounded">
              <Lightbulb className="h-4 w-4 text-amber-500 mr-2" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

// Main Sandbox Component
const Sandbox: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const features = [
    {
      id: "ui-experiments",
      title: "UI Experiments",
      description: "Explore new interface designs and interactions",
      status: "experimental" as const,
      component: ExperimentalUI,
    },
    {
      id: "api-integrations",
      title: "API Integrations",
      description: "Preview upcoming third-party service integrations",
      status: "in-progress" as const,
      component: APIIntegrations,
    },
    {
      id: "analytics",
      title: "Advanced Analytics",
      description: "Next-generation project and team analytics",
      status: "demo" as const,
      component: AnalyticsDashboard,
    },
    {
      id: "ai-features",
      title: "AI-Powered Features",
      description: "Smart automation and insights powered by AI",
      status: "concept" as const,
      component: AIFeatures,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Feature Sandbox
            </h1>
            <p className="text-gray-600">
              Explore upcoming features and experimental functionality
            </p>
          </div>
          <Badge className="bg-primary-light text-primary flex items-center gap-1">
            <Beaker size={14} />
            <span>Experimental</span>
          </Badge>
        </div>

        {activeDemo ? (
          <div className="space-y-4">
            <TextButton
              text="Back to all features"
              icon={<ArrowLeft size={16} className="text-primary" />}
              onClick={() => setActiveDemo(null)}
              className="mb-2"
            />
            <Card className="border-none bg-white">
              <CardHeader>
                <CardTitle>
                  {features.find((f) => f.id === activeDemo)?.title}
                </CardTitle>
                <CardDescription>
                  {features.find((f) => f.id === activeDemo)?.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {React.createElement(
                  features.find((f) => f.id === activeDemo)?.component ||
                    (() => null)
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <Tabs defaultValue="all" className="w-full">
              <TabsList>
                <TabsTrigger value="all">All Features</TabsTrigger>
                <TabsTrigger value="experimental">Experimental</TabsTrigger>
                <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                <TabsTrigger value="demo">Demo Ready</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {features.map((feature) => (
                    <FeatureCard
                      key={feature.id}
                      title={feature.title}
                      description={feature.description}
                      status={feature.status}
                      onClick={() => setActiveDemo(feature.id)}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="experimental" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {features
                    .filter((f) => f.status === "experimental")
                    .map((feature) => (
                      <FeatureCard
                        key={feature.id}
                        title={feature.title}
                        description={feature.description}
                        status={feature.status}
                        onClick={() => setActiveDemo(feature.id)}
                      />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="in-progress" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {features
                    .filter((f) => f.status === "in-progress")
                    .map((feature) => (
                      <FeatureCard
                        key={feature.id}
                        title={feature.title}
                        description={feature.description}
                        status={feature.status}
                        onClick={() => setActiveDemo(feature.id)}
                      />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="demo" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {features
                    .filter((f) => f.status === "demo")
                    .map((feature) => (
                      <FeatureCard
                        key={feature.id}
                        title={feature.title}
                        description={feature.description}
                        status={feature.status}
                        onClick={() => setActiveDemo(feature.id)}
                      />
                    ))}
                </div>
              </TabsContent>
            </Tabs>

            <Card className="border-none bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center">
                  <Code className="h-5 w-5 mr-2" />
                  Developer Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  The Sandbox is a space for exploring features that are still
                  in development. Features shown here may change or be removed
                  before final release.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Experimental</Badge>
                  <Badge variant="secondary">Preview</Badge>
                  <Badge variant="secondary">Feedback Welcome</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sandbox;
