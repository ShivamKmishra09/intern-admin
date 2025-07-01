import React, { useState, useEffect } from "react";
import DraggableWindow, {
  DraggableWindowState,
} from "@/components/common/windows/DraggableWindow";
import { ChevronDown, Loader2 } from "lucide-react";
import classNames from "classnames";
import {
  getPriorMilestonesFeedbackService,
  getProjectMilestonesService,
} from "@/services/project-service";
import { useParams } from "react-router-dom";
import { MilestoneListItem } from "@/constraints/types/project-details-types";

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

interface MilestoneContent {
  title: string;
  description: string;
  requirements: string[];
  feedback: string;
}

interface MilestoneFeedback {
  milestoneId: string;
  milestoneName: string;
  milestoneSequence: number;
  feedback: string;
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
  const [selectedMilestone, setSelectedMilestone] = useState<string>("");
  const [_priorMilestonesFeedback, setPriorMilestonesFeedback] = useState<
    MilestoneFeedback[]
  >([]);
  const [
    _isLoadingPriorMilestonesFeedback,
    setIsLoadingPriorMilestonesFeedback,
  ] = useState(false);

  const [milestoneContent, setMilestoneContent] =
    useState<MilestoneContent | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [milestones, setMilestones] = useState<MilestoneListItem[]>([]);
  const [isLoadingMilestones, setIsLoadingMilestones] = useState(false);

  const { projectId, milestoneId } = useParams();

  // Dummy async function to fetch milestone content
  const fetchMilestoneContent = async (
    _milestoneId: string
  ): Promise<MilestoneContent> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      title: "Deployment Feedback",
      description:
        "Final deployment phase including production setup and launch.",
      requirements: [
        "Production environment configured",
        "Deployment pipeline established",
        "Performance monitoring setup",
        "Launch checklist completed",
      ],
      feedback:
        "Deployment phase not yet reached. Focus on completing previous milestones first.",
    };
  };

  // Load milestones on component mount
  useEffect(() => {
    const loadMilestones = async () => {
      if (!projectId) return [];
      setIsLoadingMilestones(true);
      try {
        const fetchedMilestones = await getProjectMilestonesService(projectId);
        setMilestones(fetchedMilestones ?? []);
      } catch (error) {
        console.error("Error fetching milestones:", error);
        setMilestones([]);
      } finally {
        setIsLoadingMilestones(false);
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
        console.log(res);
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

  // Handle milestone selection
  const handleMilestoneSelect = async (milestoneId: string) => {
    setSelectedMilestone(milestoneId);
    setIsDropdownOpen(false);

    try {
      const content = await fetchMilestoneContent(milestoneId);
      setMilestoneContent(content);
    } catch (error) {
      console.error("Error fetching milestone content:", error);
      setMilestoneContent(null);
    }
  };

  const handleClose = () => {
    onClose();
    setSelectedMilestone("");
    setMilestoneContent(null);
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
              disabled={isLoadingMilestones}
              className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <span
                className={
                  selectedMilestone ? "text-gray-900" : "text-gray-500"
                }
              >
                {isLoadingMilestones
                  ? "Loading milestones..."
                  : selectedMilestone
                    ? milestones.find((m) => m.id === selectedMilestone)?.name
                    : "Choose a milestone..."}
              </span>
              {isLoadingMilestones ? (
                <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
              ) : (
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              )}
            </button>

            {isDropdownOpen && !isLoadingMilestones && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                {milestones.map((milestone) => (
                  <button
                    key={milestone.id}
                    onClick={() => handleMilestoneSelect(milestone.id)}
                    className="w-full text-left p-3 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-gray-900">
                        {milestone.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        #{milestone.sequence}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {milestoneContent && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-semibold text-blue-900 mb-2">
                  {milestoneContent.title}
                </h2>
                <p className="text-blue-800">{milestoneContent.description}</p>
              </div>

              <div>
                <h3 className="text-md font-semibold text-gray-800 mb-2">
                  Requirements
                </h3>
                <ul className="space-y-1">
                  {milestoneContent.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-md font-semibold text-gray-800 mb-2">
                  Feedback
                </h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-700">{milestoneContent.feedback}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </DraggableWindow>
    </>
  );
};

export default DraggableFeedbackWindow;
