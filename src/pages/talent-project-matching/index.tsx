import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, ArrowRight, Search, ArrowLeft } from "lucide-react";
import { TpmWorkflow } from "@/constraints/types/tpm-types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { getReadableTimeDifference } from "@/utils/date-utils";
import { mockWorkflows } from "@/mocks/tpm-mocks";
// import { getWorkflows } from "@/services/tpm-service";
import TextButton from "@/components/common/buttons/TextButton";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import routes from "@/routes";
import {
  getWorkflowStatusColor,
  getWorkflowStatusLabel,
} from "@/static/content/tpm-content";

// Loading skeleton component
const WorkflowSkeleton: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <Card
        key={i}
        className="cursor-pointer hover:shadow-md transition-shadow border-none shadow-card h-full"
      >
        <CardHeader className="pb-2">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="flex flex-col flex-1">
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    ))}
  </div>
);

// Error state component
const ErrorState: React.FC<{ error: string }> = ({ error }) => (
  <div className="text-center py-10">
    <p className="text-red-500 mb-4">{error}</p>
    <Button onClick={() => window.location.reload()}>Retry</Button>
  </div>
);

// Empty state component
const EmptyState: React.FC = () => (
  <div className="text-center py-10">
    <p className="text-gray-500 mb-4">
      No workflows found. Create your first one!
    </p>
  </div>
);

// Workflow card component
const WorkflowCard: React.FC<{
  workflow: TpmWorkflow;
  onClick: (id: string) => void;
}> = ({ workflow, onClick }) => (
  <Card
    key={workflow.id}
    className="cursor-pointer hover:shadow-md transition-shadow border-none shadow-card h-full flex flex-col hover:border hover:border-primary-light"
    onClick={() => onClick(workflow.id)}
  >
    <CardHeader className="pb-2">
      <div className="flex justify-between items-start">
        <CardTitle className="text-xl">{workflow.name}</CardTitle>
        <Badge
          variant="outline"
          className={getWorkflowStatusColor(workflow.status)}
        >
          {getWorkflowStatusLabel(workflow.status)}
        </Badge>
      </div>
      <p className="text-sm text-gray-500">
        Updated{" "}
        {getReadableTimeDifference(new Date(workflow.updatedAt).getTime())}
      </p>
    </CardHeader>
    <CardContent className="flex flex-col flex-1">
      <div className="flex flex-col space-y-2 flex-1">
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">Resume weight:</p>
          <Badge variant="secondary" className="font-normal">
            {workflow.config.resumeEvaluationConfig.resumeWeight}%
          </Badge>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">Assessment weight:</p>
          <Badge variant="secondary" className="font-normal">
            {workflow.config.assessmentEvaluationConfig.assessmentWeight}%
          </Badge>
        </div>
        <div className="flex justify-end mt-auto pt-4">
          <TextButton
            text="View Details"
            icon={<ArrowRight size={16} />}
            iconPosition="right"
            onClick={(e) => {
              e.stopPropagation();
              onClick(workflow.id);
            }}
          />
        </div>
      </div>
    </CardContent>
  </Card>
);

// Search bar component
const SearchBar: React.FC = () => (
  <div className="relative mb-6">
    <Search
      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
      size={18}
    />
    <Input placeholder="Search workflows..." className="pl-10" />
  </div>
);

// Header component
const PageHeader: React.FC<{ onCreateNew: () => void }> = ({ onCreateNew }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <TextButton
          text="Back to Sandbox"
          icon={<ArrowLeft size={16} />}
          iconPosition="left"
          onClick={() => navigate(routes.sandbox.path)}
        />
      </div>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Talent Project Matching
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your talent matching workflows
          </p>
        </div>
        <PrimaryButton
          onClick={onCreateNew}
          className="flex items-center gap-2"
        >
          <Plus size={16} />
          Create New Workflow
        </PrimaryButton>
      </div>
    </div>
  );
};

const TalentProjectMatchingPage: React.FC = () => {
  const [workflows, setWorkflows] = useState<TpmWorkflow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchWorkflows = async () => {
      try {
        setIsLoading(true);
        // Mock data from tpm-mocks.ts
        const mockData: TpmWorkflow[] = mockWorkflows;

        setWorkflows(mockData);
      } catch (err) {
        setError("Failed to load workflows. Please try again later.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWorkflows();
  }, []);

  const handleCreateNew = () => {
    navigate(routes.createTpmWorkflow.generate());
  };

  const handleWorkflowClick = (workflowId: string) => {
    navigate(`${routes.tpmWorkflowDetails.generate(workflowId)}`);
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <PageHeader onCreateNew={handleCreateNew} />
      <SearchBar />

      {isLoading && <WorkflowSkeleton />}

      {!isLoading && error && <ErrorState error={error} />}

      {!isLoading && !error && workflows.length === 0 && <EmptyState />}

      {!isLoading && !error && workflows.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflows.map((workflow) => (
            <WorkflowCard
              key={workflow.id}
              workflow={workflow}
              onClick={handleWorkflowClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TalentProjectMatchingPage;
