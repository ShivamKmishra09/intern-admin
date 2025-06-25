import { FeedbackType } from "@/constraints/enums/core-enums";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { ChevronLeft } from "react-feather";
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
import { PanelRightOpen, MessageSquare } from "lucide-react";
import MilestoneInsights from "./components/milestone-insight/MilestoneInsights";
import classNames from "classnames";
import { useCoreStore } from "@/stores/core-store";
import DraggableFeedbackWindow from "./components/DraggableFeedbackWindow";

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
    showMilestoneInsights ? "w-[calc(100%-22rem)]" : "w-full"
  );

  return (
    <div className="bg-grey-50/10 relative min-h-screen">
      <div className="flex flex-col gap-12 w-full max-w-screen-2xl mx-auto px-4 pt-12">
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

          {/* Open Insights Button */}
          {!showMilestoneInsights && (
            <div className="absolute right-0 top-0 flex gap-1">
              <button
                className="bg-white border border-gray-200 rounded-l px-2 py-1 shadow hover:bg-gray-50 transition"
                onClick={() => setShowMilestoneInsights(true)}
                aria-label="Open AI Insights"
              >
                <PanelRightOpen size={20} />
              </button>
              <button
                className="bg-white border border-gray-200 rounded-r px-2 py-1 shadow hover:bg-gray-50 transition"
                onClick={() => setShowDraggableWindow(true)}
                aria-label="Open Draggable Window"
              >
                <MessageSquare size={20} />
              </button>
            </div>
          )}

          {/* Milestone Insights Sidebar */}
          <MilestoneInsights
            show={showMilestoneInsights}
            onClose={() => setShowMilestoneInsights(false)}
            projectId={projectId!}
            milestoneId={milestoneId!}
          />

          {/* Draggable Feedback Window */}
          <DraggableFeedbackWindow
            isOpen={showDraggableWindow}
            onClose={() => setShowDraggableWindow(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default GiveMilestoneFeedback;
