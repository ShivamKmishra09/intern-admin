import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, Users } from "react-feather";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TpmCohort } from "@/constraints/types/tpm-types";

interface CohortSelectionProps {
  selectedCohort: TpmCohort | null;
  onCohortSelect: (cohort: TpmCohort) => void;
  triggerButton?: React.ReactNode;
  readonly?: boolean;
}

const CohortSelection: React.FC<CohortSelectionProps> = ({
  selectedCohort,
  onCohortSelect,
  triggerButton,
  readonly = false,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Mock cohorts data - replace with actual API call
  const cohorts: TpmCohort[] = [
    {
      id: "1",
      name: "Frontend Engineers 2024",
      description: "Frontend engineering talents from top tech companies",
      totalTalents: 50,
      createdAt: "2024-03-01",
      updatedAt: "2024-03-01",
    },
    {
      id: "2",
      name: "Full Stack Developers",
      description: "Full stack developers with 3+ years of experience",
      totalTalents: 75,
      createdAt: "2024-02-15",
      updatedAt: "2024-02-15",
    },
    {
      id: "3",
      name: "UI/UX Designers",
      description: "Product designers with expertise in web and mobile",
      totalTalents: 30,
      createdAt: "2024-03-10",
      updatedAt: "2024-03-10",
    },
  ];

  const filteredCohorts = cohorts.filter((cohort) =>
    cohort.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCohortSelect = (cohort: TpmCohort) => {
    onCohortSelect(cohort);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {triggerButton || (
          <div
            className={`border-2 ${readonly ? "border-gray-200 bg-gray-50" : "border-dashed hover:border-primary"} rounded-lg p-6 text-center ${readonly ? "" : "cursor-pointer hover:border-primary"} transition-colors`}
          >
            <Users className="mx-auto text-primary mb-3" size={32} />
            <p className="text-sm font-medium mb-1">
              {readonly ? "Selected Cohort" : "Select Cohort"}
            </p>
            <p className="text-xs text-gray-500">
              {readonly
                ? "This cohort is preselected for this workflow"
                : "Choose a cohort to create workflow for"}
            </p>
          </div>
        )}
      </DialogTrigger>
      {!readonly && (
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Select Cohort</DialogTitle>
          </DialogHeader>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <Input
              placeholder="Search cohorts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {filteredCohorts.map((cohort) => (
              <Card
                key={cohort.id}
                className={`p-4 cursor-pointer transition-colors hover:bg-gray-50 ${
                  selectedCohort?.id === cohort.id ? "border-primary" : ""
                }`}
                onClick={() => handleCohortSelect(cohort)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="text-primary" size={16} />
                      <h3 className="font-medium">{cohort.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {cohort.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {cohort.totalTalents} talents
                      </Badge>
                      <span className="text-xs text-gray-500">
                        Created{" "}
                        {new Date(cohort.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  {selectedCohort?.id === cohort.id && (
                    <Badge className="bg-primary">Selected</Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
};

export default CohortSelection;
