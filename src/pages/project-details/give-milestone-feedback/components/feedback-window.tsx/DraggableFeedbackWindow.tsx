import React, { useState, useEffect } from "react";
import DraggableWindow, {
  DraggableWindowState,
} from "@/components/common/windows/DraggableWindow";
import { ChevronDown, Loader2 } from "lucide-react";
import classNames from "classnames";
import { getPriorMilestonesFeedbackService } from "@/services/project-service";
import { useParams } from "react-router-dom";
import { ParsedFeedbackItem } from "@/constraints/types/project-details-types";
import DisplayFeedback from "./DisplayFeedback";
import { getProjectTeamService } from "@/services/project-service";
import { TeamMember } from "@/constraints/types/project-types";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";

interface DraggableFeedbackWindowProps {
  isOpen: boolean;
  onClose: () => void;
  windowState: DraggableWindowState;
  onMinimize: () => void;
  onMaximize: () => void;
  onRestore: () => void;
  onDragStop: (position: { x: number; y: number }) => void;
  windowPosition: { x: number; y: number };
}

interface MilestoneFeedback {
  milestoneId: string;
  milestoneName: string;
  milestoneSequence: number;
  feedbackData: Array<{
    id: string;
    feedbackResult: ParsedFeedbackItem[];
    giver: {
      id: string;
      name: string;
    };
    receiver: {
      id: string;
      userType: string;
    };
  }>;
}

const DraggableFeedbackWindow: React.FC<DraggableFeedbackWindowProps> = ({
  isOpen,
  onClose,
  windowState,
  onMinimize,
  onMaximize,
  onRestore,
  onDragStop,
  windowPosition,
}) => {
  const [selectedMilestone, setSelectedMilestone] = useState<
    MilestoneFeedback | undefined
  >();
  const [priorMilestonesFeedback, setPriorMilestonesFeedback] = useState<
    MilestoneFeedback[]
  >([]);
  const [
    isLoadingPriorMilestonesFeedback,
    setIsLoadingPriorMilestonesFeedback,
  ] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { projectId, milestoneId } = useParams();

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const loadTeamMembers = async () => {
      try {
        if (!projectId) return [];
        const res = await getProjectTeamService(projectId);
        setTeamMembers(res ?? []);
      } catch (error) {
        showToastMessage(ToastType.ERROR, "Error fetching team members");
        setTeamMembers([]);
      }
    };
    loadTeamMembers();
  }, [projectId]);

  // Load milestones on component mount
  useEffect(() => {
    const loadMilestones = async () => {
      if (!projectId || !milestoneId) return [];
      setIsLoadingPriorMilestonesFeedback(true);
      try {
        const res = await getPriorMilestonesFeedbackService(
          projectId,
          milestoneId
        );
        setPriorMilestonesFeedback(res ?? []);
      } catch (error) {
        console.error("Error fetching prior milestones feedback:", error);
        setPriorMilestonesFeedback([]);
      } finally {
        setIsLoadingPriorMilestonesFeedback(false);
      }
    };

    if (isOpen) {
      loadMilestones();
    }
  }, [isOpen, projectId, milestoneId]);

  useEffect(() => {
    const loadPriorMilestonesFeedback = async () => {
      if (!projectId || !milestoneId) return [];
      setIsLoadingPriorMilestonesFeedback(true);
      try {
        const res = await getPriorMilestonesFeedbackService(
          projectId,
          milestoneId
        );
        setPriorMilestonesFeedback(res ?? []);
      } catch (error) {
        console.error("Error fetching prior milestones feedback:", error);
        setPriorMilestonesFeedback([]);
      } finally {
        setIsLoadingPriorMilestonesFeedback(false);
      }
    };
    loadPriorMilestonesFeedback();
  }, [projectId, milestoneId]);

  const handleClose = () => {
    onClose();
    setSelectedMilestone(undefined);
  };

  const handleMilestoneSelect = (milestoneId: string) => {
    setSelectedMilestone(
      priorMilestonesFeedback.find((m) => m.milestoneId === milestoneId)
    );
    setIsDropdownOpen(false);
  };

  return (
    <>
      {/* Main Draggable Window */}
      <DraggableWindow
        title="Milestone Feedback"
        isOpen={isOpen}
        state={windowState}
        position={windowPosition}
        onClose={handleClose}
        onMinimize={onMinimize}
        onMaximize={onMaximize}
        onRestore={onRestore}
        onDragStop={onDragStop}
        bounds="body"
        className="border-grey-border shadow-card"
      >
        <div
          className={classNames("p-6 space-y-6", {
            "h-[300px] max-w-[500px] overflow-y-auto":
              windowState === DraggableWindowState.NORMAL,
          })}
        >
          {/* Greeting */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Hello there! 👋
            </h1>
            <p className="text-gray-600">
              Welcome to the milestone feedback system. Please select a
              milestone to view its details and feedback.
            </p>
          </div>

          {/* Milestone Dropdown */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Milestone
            </label>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              disabled={isLoadingPriorMilestonesFeedback}
              className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <span
                className={
                  selectedMilestone ? "text-gray-900" : "text-gray-500"
                }
              >
                {isLoadingPriorMilestonesFeedback
                  ? "Loading milestones..."
                  : selectedMilestone
                    ? selectedMilestone.milestoneName
                    : "Choose a milestone..."}
              </span>
              {isLoadingPriorMilestonesFeedback ? (
                <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
              ) : (
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              )}
            </button>

            {isDropdownOpen && !isLoadingPriorMilestonesFeedback && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                {priorMilestonesFeedback.map((milestone) => (
                  <button
                    key={milestone.milestoneId}
                    onClick={() => handleMilestoneSelect(milestone.milestoneId)}
                    className="w-full text-left p-3 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-gray-900">
                        {milestone.milestoneName}
                      </div>
                      <div className="text-sm text-gray-500">
                        #{milestone.milestoneSequence}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedMilestone && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-semibold text-blue-900 mb-2">
                  {selectedMilestone?.milestoneName}
                </h2>
                {/* <p className="text-blue-800">Sample Description</p> */}
              </div>
              <DisplayFeedback
                feedbackData={selectedMilestone?.feedbackData}
                teamMembers={teamMembers}
              />
            </div>
          )}
        </div>
      </DraggableWindow>
    </>
  );
};

export default DraggableFeedbackWindow;
