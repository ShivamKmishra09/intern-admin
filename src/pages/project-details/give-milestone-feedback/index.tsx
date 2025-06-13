import { FeedbackType } from "@/constraints/enums/core-enums";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import routes from "@/routes";
import { Accordion } from "@/components/ui/accordion";
import { ChevronLeft } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import FeedbackAlreadySubmitted from "./components/FeedbackSubmitted";
import MilestoneNotFound from "./components/MilestoneNotFound";
import ProjectNotFound from "./components/ProjectNotFound";
import SomethingWentWrong from "./components/SomethingWentWrong";
import MilestoneFeedbackStatusLoader from "./components/Loader";
import {
  ErrorType,
  FeedbackStatus,
  MilestoneFeedbackStatus,
} from "@/constraints/enums/core-enums";
import { MilestoneFeedbackProgress } from "@/constraints/types/project-details-types";
import FeedbackAccordionItem from "./components/FeedbackAccordionItem";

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
  const [isLoading, setIsLoading] = useState(false);
  const [errorType, setErrorType] = useState<ErrorType | undefined>();
  const [feedbackProgress, setFeedbackProgress] = useState<
    MilestoneFeedbackProgress | undefined
  >();

  useEffect(() => {
    setIsLoading(true);
    // add api call
    if (
      milestoneFeedbackProgress.overallStatus ===
      MilestoneFeedbackStatus.COMPLETED
    ) {
      setErrorType(ErrorType.FEEDBACK_ALREADY_SUBMITTED);
      setIsLoading(false);
      return;
    }
    setFeedbackProgress(milestoneFeedbackProgress);
    setIsLoading(false);
  }, []);

  const getErrorComponent = () => {
    switch (errorType) {
      case ErrorType.FEEDBACK_ALREADY_SUBMITTED:
        return <FeedbackAlreadySubmitted />;
      case ErrorType.MILESTONE_NOT_FOUND:
        return <MilestoneNotFound />;
      case ErrorType.PROJECT_NOT_FOUND:
        return <ProjectNotFound />;
      default:
        return <SomethingWentWrong />;
    }
  };

  if (isLoading) return <MilestoneFeedbackStatusLoader />;
  if (errorType) return getErrorComponent();

  const { projectId } = useParams();
  const navigate = useNavigate();
  return (
    <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
      <div className="py-12 flex flex-col gap-12 w-full max-w-screen-2xl overflow-x-auto mx-auto px-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-grey-heading">
              {feedbackProgress?.project.name}
            </h1>
            <p className="text-gray-600">
              Milestone: {feedbackProgress?.milestone.name}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <TextButton
              text="Back to Project"
              icon={<ChevronLeft size={16} />}
              onClick={() =>
                navigate(routes.projectDetails.generate(projectId!))
              }
            />
          </div>
          <Accordion type="single" collapsible className="space-y-4 w-full">
            {feedbackProgress?.feedbacks.map((feedback) => (
              <FeedbackAccordionItem key={feedback.type} feedback={feedback} />
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default GiveMilestoneFeedback;
