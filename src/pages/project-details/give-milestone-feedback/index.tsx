import { FeedbackType } from "@/constraints/enums/core-enums";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { Activity, ChevronLeft, ChevronRight, Database } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import FeedbackAlreadySubmitted from "./components/FeedbackSubmitted";
import MilestoneNotFound from "./components/MilestoneNotFound";
import ProjectNotFound from "./components/ProjectNotFound";
import SomethingWentWrong from "./components/SomethingWentWrong";
import MilestoneFeedbackStatusLoader from "./components/Loader";
import {
  FeedbackStatus,
  MilestoneFeedbackStatus,
} from "@/constraints/enums/core-enums";
import { MilestoneFeedbackErrorType } from "@/constraints/enums/feedback-enums";
import { MilestoneFeedbackProgress } from "@/constraints/types/milestone-insights-types";
import FeedbackItem from "./components/FeedbackItem";
import MilestoneInsights from "./components/milestone-insight/MilestoneInsights";
import classNames from "classnames";
import { useCoreStore } from "@/stores/core-store";
import DraggableFeedbackWindow from "./components/feedback-window.tsx/DraggableFeedbackWindow";
import { DraggableWindowState } from "@/components/common/windows/DraggableWindow";

const milestoneFeedbackProgress = {
  project: {
    id: "1",
    name: "Project 1",
  },
  milestone: {
    id: "1",
    name: "Milestone 1",
  },
  overallStatus: MilestoneFeedbackStatus.PENDING,
  feedbacks: [
    {
      type: FeedbackType.MANAGER_TO_PEER,
      status: FeedbackStatus.PENDING,
    },
    {
      type: FeedbackType.MANAGER_TO_TEAM,
      status: FeedbackStatus.PENDING,
    },
  ],
};

const GiveMilestoneFeedback = () => {
  const { populateFeedbackSkeletons } = useCoreStore();
  const [isLoading, setIsLoading] = useState(false);
  const [errorType, setErrorType] = useState<
    MilestoneFeedbackErrorType | undefined
  >();
  const [feedbackProgress, setFeedbackProgress] = useState<
    MilestoneFeedbackProgress | undefined
  >();
  const [showMilestoneInsights, setShowMilestoneInsights] = useState(false);
  const [showDraggableWindow, setShowDraggableWindow] = useState(false);
  const [draggableWindowState, setDraggableWindowState] =
    useState<DraggableWindowState>(DraggableWindowState.NORMAL);
  const [windowPosition, setWindowPosition] = useState({ x: 100, y: 100 });

  useEffect(() => {
    populateFeedbackSkeletons();
  }, [populateFeedbackSkeletons]);

  useEffect(() => {
    setIsLoading(true);
    // add api call
    if (
      milestoneFeedbackProgress.overallStatus ===
      MilestoneFeedbackStatus.COMPLETED
    ) {
      setErrorType(MilestoneFeedbackErrorType.FEEDBACK_ALREADY_SUBMITTED);
      setIsLoading(false);
      return;
    }
    setFeedbackProgress(milestoneFeedbackProgress);
    setIsLoading(false);
  }, []);

  // Reset draggable window state when window is closed
  useEffect(() => {
    if (!showDraggableWindow) {
      setDraggableWindowState(DraggableWindowState.NORMAL);
    }
  }, [showDraggableWindow]);

  const toggleMilestoneInsights = () => {
    setShowMilestoneInsights((cur) => !cur);
  };

  const getErrorComponent = () => {
    switch (errorType) {
      case MilestoneFeedbackErrorType.FEEDBACK_ALREADY_SUBMITTED:
        return <FeedbackAlreadySubmitted />;
      case MilestoneFeedbackErrorType.MILESTONE_NOT_FOUND:
        return <MilestoneNotFound />;
      case MilestoneFeedbackErrorType.PROJECT_NOT_FOUND:
        return <ProjectNotFound />;
      default:
        return <SomethingWentWrong />;
    }
  };

  if (isLoading) return <MilestoneFeedbackStatusLoader />;
  if (errorType) return getErrorComponent();

  const { projectId, milestoneId } = useParams();
  const navigate = useNavigate();

  // Calculate left content width based on sidebar state
  const leftContentClass = classNames(
    "flex flex-col transition-all duration-300",
    showMilestoneInsights ? "w-[calc(100%-24rem)]" : "w-[calc(100%-2rem)]"
  );

  const openDraggableWindow = () => {
    // If window is already open but minimized, restore it to normal state
    if (
      showDraggableWindow &&
      draggableWindowState === DraggableWindowState.MINIMIZED
    ) {
      setDraggableWindowState(DraggableWindowState.NORMAL);
    } else {
      setShowDraggableWindow(true);
    }
  };

  const handleWindowClose = () => {
    setShowDraggableWindow(false);
    setDraggableWindowState(DraggableWindowState.NORMAL);
  };

  const handleWindowMinimize = () => {
    setDraggableWindowState(DraggableWindowState.MINIMIZED);
  };

  const handleWindowMaximize = () => {
    setDraggableWindowState(DraggableWindowState.MAXIMIZED);
  };

  const handleWindowRestore = () => {
    setDraggableWindowState(DraggableWindowState.NORMAL);
  };

  const handleWindowDragStop = (position: { x: number; y: number }) => {
    setWindowPosition(position);
  };

  return (
    <div className="bg-grey-50/10 relative min-h-screen flex">
      <div className="flex flex-col gap-12 w-full max-w-[1600px] mx-auto px-4 pt-12">
        {/* Header */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-grey-heading">
              {feedbackProgress?.project.name}
            </h1>
            <p className="text-gray-600">
              Milestone: {feedbackProgress?.milestone.name}
            </p>
          </div>
        </header>

        {/* Back Button */}
        <div>
          <TextButton
            text="Back to Project"
            icon={<ChevronLeft size={16} />}
            onClick={() => navigate(routes.projectDetails.generate(projectId!))}
          />
        </div>

        {/* Main Content Row */}
        <div className="flex flex-row gap-6 relative">
          {/* Left Content Area */}
          <section className={leftContentClass}>
            {feedbackProgress?.feedbacks.map((feedback) => (
              <FeedbackItem key={feedback.type} feedback={feedback} />
            ))}
          </section>

          {/* Milestone Insights Sidebar */}
          <MilestoneInsights
            show={showMilestoneInsights}
            onClose={() => setShowMilestoneInsights(false)}
            projectId={projectId!}
            milestoneId={milestoneId!}
          />
        </div>
      </div>
      <>
        {/* Draggable Feedback Window */}
        <DraggableFeedbackWindow
          isOpen={showDraggableWindow}
          onClose={handleWindowClose}
          windowState={draggableWindowState}
          onMinimize={handleWindowMinimize}
          onMaximize={handleWindowMaximize}
          onRestore={handleWindowRestore}
          onDragStop={handleWindowDragStop}
          windowPosition={windowPosition}
        />
        <div
          className={classNames(
            "fixed right-0 h-screen z-40 flex flex-col gap-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2",
            {
              hidden: draggableWindowState === DraggableWindowState.MAXIMIZED,
            }
          )}
        >
          <button
            className={classNames("p-3 rounded-md transition-colors group", {
              "hover:bg-gray-50": !showMilestoneInsights,
              "bg-primary-light": showMilestoneInsights,
            })}
            onClick={toggleMilestoneInsights}
            aria-label="Open Milestone Insights"
            title="Milestone Insights"
          >
            {showMilestoneInsights ? (
              <ChevronRight size={20} className="text-primary" />
            ) : (
              <Activity size={20} className="text-gray-600" />
            )}
          </button>
          <div className="h-0.5 rounded-md bg-grey-border" />
          <button
            className={classNames(
              "p-3 rounded-md transition-colors group relative",
              {
                "hover:bg-gray-50": !showDraggableWindow,
                "bg-primary-light": showDraggableWindow,
              }
            )}
            onClick={openDraggableWindow}
            aria-label="Open Draggable Window"
            title="Milestone Feedback"
          >
            <Database
              size={20}
              className={classNames("text-gray-600", {
                "text-primary": showDraggableWindow,
              })}
            />
            {/* Dot indicator when window is minimized */}
            {draggableWindowState === DraggableWindowState.MINIMIZED && (
              <div className="absolute -top-1 -right-1 size-3 bg-primary rounded-full border-2 border-white"></div>
            )}
          </button>
        </div>
      </>
    </div>
  );
};

export default GiveMilestoneFeedback;
