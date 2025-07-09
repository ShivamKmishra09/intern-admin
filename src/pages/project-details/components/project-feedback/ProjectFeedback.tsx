import React, { useEffect, useState } from "react";
import { isEmpty } from "lodash";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dropdown, Tooltip } from "@trumio/trumio-design-system";
import FeedbackCard from "./components/FeedbackCard";
import {
  exportFeedbackResultsService,
  getProjectFeedbackService,
} from "@/services/project-service";
import { ProjectFeedback as ProjectFeedbackType } from "@/constraints/types/project-details-types";
import { FEEDBACK_TYPES } from "@/static/constants/core-constants";
import { MilestoneListItem } from "@/constraints/types/project-details-types";
import { getProjectMilestonesService } from "@/services/project-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import Loader from "./components/Loader";
import EmptyFeedback from "./components/EmptyFeedback";
import { useCoreStore } from "@/stores/core-store";
import { useProjectStore } from "@/stores/project-store";
import TextButton from "@/components/common/buttons/TextButton";
import { Download } from "react-feather";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

const ProjectFeedback: React.FC = () => {
  const project = useProjectStore((state) => state.project);
  const [feedbacks, setFeedbacks] = useState<ProjectFeedbackType[]>([]);
  const [milestones, setMilestones] = useState<MilestoneListItem[]>([]);
  const [isFeedbacksLoading, setIsFeedbacksLoading] = useState(false);
  const [isMilestonesLoading, setIsMilestonesLoading] = useState(false);
  // Filter state
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedMilestone, setSelectedMilestone] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState(false);
  const isFeedbackSkeletonsLoading = useCoreStore(
    (state) => state.isFeedbackSkeletonsLoading
  );
  const populateFeedbackSkeletons = useCoreStore(
    (state) => state.populateFeedbackSkeletons
  );

  useEffect(() => {
    const fetchFeedbacks = async () => {
      if (isFeedbackSkeletonsLoading) return;
      setIsFeedbacksLoading(true);
      try {
        const feedbackResult = await getProjectFeedbackService(project.id);
        setFeedbacks(feedbackResult || []);
      } catch (error: unknown) {
        showToastMessage(
          ToastType.ERROR,
          error instanceof Error ? error.message : "Failed to fetch feedbacks"
        );
      } finally {
        setIsFeedbacksLoading(false);
      }
    };
    fetchFeedbacks();
  }, [project.id, isFeedbackSkeletonsLoading]);

  useEffect(() => {
    const fetchMilestones = async () => {
      setIsMilestonesLoading(true);
      try {
        const milestonesResult = await getProjectMilestonesService(project.id);
        setMilestones(milestonesResult || []);
      } catch (error: unknown) {
        showToastMessage(
          ToastType.ERROR,
          error instanceof Error ? error.message : "Failed to fetch milestones"
        );
      } finally {
        setIsMilestonesLoading(false);
      }
    };
    fetchMilestones();
  }, [project.id]);

  useEffect(() => {
    populateFeedbackSkeletons();
  }, [populateFeedbackSkeletons]);

  // Dropdown options
  const milestoneOptions = milestones.map((milestone) => ({
    value: milestone.id,
    label: milestone.name,
  }));

  // Filter feedbacks
  const filteredFeedbacks = feedbacks.filter((feedback) => {
    const typeMatch = isEmpty(selectedType) || feedback.type === selectedType;
    const milestoneMatch =
      isEmpty(selectedMilestone) || feedback.milestone.id === selectedMilestone;
    return typeMatch && milestoneMatch;
  });

  const isLoading =
    isFeedbacksLoading || isMilestonesLoading || isFeedbackSkeletonsLoading;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const response = await exportFeedbackResultsService(
        project.id,
        selectedType,
        selectedMilestone
      );
      const contentType = response?.headers["content-type"];
      const disposition = response?.headers["content-disposition"];
      const blob = new Blob([response?.data], { type: contentType });

      let filename = "download.xlsx";
      if (disposition && disposition.includes("filename=")) {
        filename = disposition.split("filename=")[1].replace(/['"]/g, "");
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
      showToastMessage(ToastType.ERROR, "Failed to download feedback results");
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadButton = (
    <TextButton
      text={isDownloading ? "Downloading" : "Download"}
      icon={
        isDownloading ? (
          <GenericSpinner size="sm" />
        ) : (
          <Download size={16} className="text-primary" />
        )
      }
      iconPosition="right"
      disabled={isDownloading || !selectedType}
      onClick={handleDownload}
    />
  );

  return (
    <Card className="bg-white border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">Feedback</CardTitle>
        <CardDescription>View feedback for each milestone</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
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
          {selectedType ? (
            downloadButton
          ) : (
            <Tooltip message="Select a feedback type to download">
              {downloadButton}
            </Tooltip>
          )}
        </div>

        {isLoading ? (
          <Loader />
        ) : isEmpty(filteredFeedbacks) ? (
          <EmptyFeedback />
        ) : (
          filteredFeedbacks.map((feedback) => (
            <FeedbackCard key={feedback.id} feedback={feedback} />
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectFeedback;
