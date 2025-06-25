import React, { useState, useEffect } from "react";
import DraggableWindow, {
  DraggableWindowState,
} from "@/components/common/windows/DraggableWindow";
import { MessageSquare, ChevronDown, Loader2 } from "lucide-react";

interface DraggableFeedbackWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Milestone {
  id: string;
  name: string;
  description: string;
  status: string;
}

interface MilestoneContent {
  title: string;
  description: string;
  requirements: string[];
  feedback: string;
}

const DraggableFeedbackWindow: React.FC<DraggableFeedbackWindowProps> = ({
  isOpen,
  onClose,
}) => {
  const [windowState, setWindowState] = useState<DraggableWindowState>(
    DraggableWindowState.NORMAL
  );
  const [windowPosition, setWindowPosition] = useState({ x: 100, y: 100 });
  const [selectedMilestone, setSelectedMilestone] = useState<string>("");
  const [milestoneContent, setMilestoneContent] =
    useState<MilestoneContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Mock milestones data
  const milestones: Milestone[] = [
    {
      id: "1",
      name: "Project Planning",
      description: "Initial project setup and planning phase",
      status: "completed",
    },
    {
      id: "2",
      name: "Design Phase",
      description: "UI/UX design and wireframing",
      status: "in-progress",
    },
    {
      id: "3",
      name: "Development",
      description: "Core development and implementation",
      status: "pending",
    },
    {
      id: "4",
      name: "Testing",
      description: "Quality assurance and testing",
      status: "pending",
    },
    {
      id: "5",
      name: "Deployment",
      description: "Final deployment and launch",
      status: "pending",
    },
  ];

  // Dummy async function to fetch milestone content
  const fetchMilestoneContent = async (
    milestoneId: string
  ): Promise<MilestoneContent> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const contentMap: Record<string, MilestoneContent> = {
      "1": {
        title: "Project Planning Feedback",
        description:
          "This milestone focused on establishing project scope, timeline, and resource allocation.",
        requirements: [
          "Project scope document completed",
          "Timeline and milestones defined",
          "Resource allocation plan created",
          "Stakeholder approval received",
        ],
        feedback:
          "Excellent planning phase with comprehensive documentation. All requirements met with high quality deliverables.",
      },
      "2": {
        title: "Design Phase Feedback",
        description:
          "UI/UX design phase including wireframes, mockups, and design system development.",
        requirements: [
          "Wireframes completed for all screens",
          "Design system established",
          "User flow diagrams created",
          "Design review and approval completed",
        ],
        feedback:
          "Strong design work with good attention to user experience. Consider adding more accessibility features.",
      },
      "3": {
        title: "Development Feedback",
        description:
          "Core development phase including frontend and backend implementation.",
        requirements: [
          "Frontend components developed",
          "Backend API endpoints created",
          "Database schema implemented",
          "Integration testing completed",
        ],
        feedback:
          "Development is progressing well. Code quality is good but needs more comprehensive testing.",
      },
      "4": {
        title: "Testing Feedback",
        description:
          "Quality assurance phase including unit, integration, and user acceptance testing.",
        requirements: [
          "Unit tests written and passing",
          "Integration tests completed",
          "User acceptance testing done",
          "Bug fixes implemented",
        ],
        feedback:
          "Testing phase not yet started. Ensure comprehensive test coverage when this phase begins.",
      },
      "5": {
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
      },
    };

    return (
      contentMap[milestoneId] || {
        title: "No Content Available",
        description: "Content for this milestone is not available.",
        requirements: [],
        feedback: "No feedback available for this milestone.",
      }
    );
  };

  // Handle milestone selection
  const handleMilestoneSelect = async (milestoneId: string) => {
    setSelectedMilestone(milestoneId);
    setIsDropdownOpen(false);
    setIsLoading(true);

    try {
      const content = await fetchMilestoneContent(milestoneId);
      setMilestoneContent(content);
    } catch (error) {
      console.error("Error fetching milestone content:", error);
      setMilestoneContent(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset window state when opening after being closed
  useEffect(() => {
    if (isOpen && windowState === DraggableWindowState.CLOSED) {
      setWindowState(DraggableWindowState.NORMAL);
    }
  }, [isOpen, windowState]);

  const handleClose = () => {
    setWindowState(DraggableWindowState.CLOSED);
    // Reset all state when closing
    setSelectedMilestone("");
    setMilestoneContent(null);
    setIsLoading(false);
    setIsDropdownOpen(false);
    onClose();
  };

  const handleMinimize = () => {
    setWindowState(DraggableWindowState.MINIMIZED);
  };

  const handleRestore = () => {
    setWindowState(DraggableWindowState.NORMAL);
  };

  return (
    <>
      {/* Main Draggable Window */}
      <DraggableWindow
        title="Milestone Feedback"
        isOpen={isOpen}
        state={windowState as any}
        position={windowPosition}
        onClose={handleClose}
        onMinimize={handleMinimize}
        onMaximize={() => setWindowState(DraggableWindowState.MAXIMIZED)}
        onRestore={handleRestore}
        onDragStop={setWindowPosition}
        bounds="body"
        className="border-grey-border shadow-card"
      >
        <div className="p-6 space-y-6 h-[300px] max-w-[600px] overflow-y-auto">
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
              className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span
                className={
                  selectedMilestone ? "text-gray-900" : "text-gray-500"
                }
              >
                {selectedMilestone
                  ? milestones.find((m) => m.id === selectedMilestone)?.name
                  : "Choose a milestone..."}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                {milestones.map((milestone) => (
                  <button
                    key={milestone.id}
                    onClick={() => handleMilestoneSelect(milestone.id)}
                    className="w-full text-left p-3 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none border-b border-gray-100 last:border-b-0"
                  >
                    <div className="font-medium text-gray-900">
                      {milestone.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {milestone.description}
                    </div>
                    <div
                      className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                        milestone.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : milestone.status === "in-progress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {milestone.status}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Milestone Content */}
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
              <span className="ml-2 text-gray-600">
                Loading milestone content...
              </span>
            </div>
          )}

          {!isLoading && milestoneContent && (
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

      {/* Minimized Window Indicator */}
      {isOpen && windowState === DraggableWindowState.MINIMIZED && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handleRestore}
            className="bg-blue-500 text-white p-3 rounded-lg shadow-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
            title="Restore Milestone Feedback Window"
          >
            <MessageSquare size={20} />
            <span className="text-sm font-medium">Feedback</span>
          </button>
        </div>
      )}
    </>
  );
};

export default DraggableFeedbackWindow;
