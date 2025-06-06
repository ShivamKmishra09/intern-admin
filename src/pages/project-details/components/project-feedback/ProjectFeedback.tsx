import React, { useEffect, useState } from "react";
import { isEmpty } from "lodash";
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
import { FEEDBACK_TYPES } from "@/static/constants/core-constants";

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

  const milestones = project.milestones || [];

  // Filter state
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedMilestone, setSelectedMilestone] = useState<string>("");

  // Dropdown options
  const milestoneOptions = milestones.map((milestone) => ({
    value: milestone.id,
    label: milestone.name,
  }));

  // Filter feedbacks
  const filteredFeedbacks = feedbacks
    .filter((feedback: ProjectFeedbackType) => {
      const typeMatch = isEmpty(selectedType) || feedback.type === selectedType;
      const milestoneMatch =
        isEmpty(selectedMilestone) ||
        feedback.milestoneId === selectedMilestone;
      return typeMatch && milestoneMatch;
    })
    .map((feedback) => ({
      ...feedback,
      milestoneSequence:
        milestones.find((milestone) => milestone.id === feedback.milestoneId)
          ?.sequence || 0,
    }));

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
          filteredFeedbacks.map((feedback) => (
            <FeedbackCard
              key={feedback.feedbackId}
              feedback={feedback}
              milestoneSequence={feedback.milestoneSequence}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectFeedback;
