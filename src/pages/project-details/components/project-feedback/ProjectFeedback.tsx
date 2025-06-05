import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dropdown } from "@trumio/trumio-design-system";
import { ProjectDetailItem } from "@/constraints/types/project-types";
import FeedbackCard from "./components/FeedbackCard";
import { getProjectFeedbackService } from "@/services/project-service";
import { ProjectFeedback as ProjectFeedbackType } from "@/constraints/types/project-details-types";
import { mockFeedback } from "@/mocks/project-mocks";

const FEEDBACK_TYPES = [
  { value: "PEER_TO_PEER", label: "Peer to Peer" },
  { value: "MANAGER_TO_PEER", label: "Manager to Peer" },
  { value: "MANAGER_TO_TEAM", label: "Manager to Team" },
  { value: "SELF", label: "Self" },
];

const getMilestones = (project: ProjectDetailItem) => {
  if (project.milestones && Array.isArray(project.milestones)) {
    return project.milestones.map((m: any) => ({
      id: m.id || m.milestone_id,
      name: m.name || m.description || m.id || m.milestone_id,
      sequence: m.sequence,
    }));
  }
  // fallback: get unique milestone_ids from feedback
  const milestoneMap: Record<string, { id: string; name: string }> = {};
  mockFeedback.forEach((fb) => {
    if (fb.milestone_id) {
      milestoneMap[fb.milestone_id] = {
        id: fb.milestone_id,
        name: fb.milestone_id,
      };
    }
  });
  return Object.values(milestoneMap);
};

const ProjectFeedback: React.FC<{ project: ProjectDetailItem }> = ({
  project,
}) => {
  const [feedbacks, setFeedbacks] = useState<ProjectFeedbackType[]>([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      const feedbackResult = await getProjectFeedbackService(project.id);
      setFeedbacks(feedbackResult || []);
    };
    fetchFeedbacks();
  }, [project.id]);
  const milestones = getMilestones(project);

  // Filter state
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedMilestone, setSelectedMilestone] = useState<string>("");

  // Dropdown options
  const milestoneOptions = milestones.map((m) => ({
    value: m.id,
    label: m.name,
  }));

  // Filter feedbacks
  const filteredFeedbacks = feedbacks.filter((fb: ProjectFeedbackType) => {
    const typeMatch = selectedType ? fb.type === selectedType : true;
    const milestoneMatch = selectedMilestone
      ? fb.milestoneId === selectedMilestone
      : true;
    return typeMatch && milestoneMatch;
  });

  return (
    <Card className="bg-white border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">Feedback</CardTitle>
        <CardDescription>View feedback for each milestone</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-4 mb-4">
          <Dropdown
            label="Feedback Type"
            options={FEEDBACK_TYPES}
            selected={
              FEEDBACK_TYPES.find((t) => t.value === selectedType) || null
            }
            onChange={(selected) => {
              if (Array.isArray(selected)) {
                setSelectedType(selected[0]?.value || "");
              } else {
                setSelectedType(selected?.value || "");
              }
            }}
            placeholder="Filter by type"
            className="w-48"
          />
          <Dropdown
            label="Milestone"
            options={milestoneOptions}
            selected={
              milestoneOptions.find((m) => m.value === selectedMilestone) ||
              null
            }
            onChange={(selected) => {
              if (Array.isArray(selected)) {
                setSelectedMilestone(selected[0]?.value || "");
              } else {
                setSelectedMilestone(selected?.value || "");
              }
            }}
            placeholder="Filter by milestone"
            className="w-48"
          />
        </div>
        {filteredFeedbacks.length === 0 ? (
          <div className="text-gray-500">
            No feedbacks found for the selected filters.
          </div>
        ) : (
          filteredFeedbacks.map((feedback: ProjectFeedbackType) => (
            <FeedbackCard key={feedback.feedbackId} feedback={feedback} />
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectFeedback;
