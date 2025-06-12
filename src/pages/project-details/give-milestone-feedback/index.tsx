import { FeedbackType } from "@/constraints/enums/core-enums";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import routes from "@/routes";
import { Skeleton } from "@trumio/trumio-design-system";
import {
  Accordion,
  AccordionTrigger,
  AccordionItem,
  AccordionContent,
} from "@/components/ui/accordion";
import { CheckCircle, ChevronLeft } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import { getFeedbackTypeLabel } from "@/static/content/feedback-content";
import ExcelGrid from "@/components/common/form/ExcelGrid";

enum ErrorType {
  FEEDBACK_ALREADY_SUBMITTED = "FEEDBACK_ALREADY_SUBMITTED",
  MILESTONE_NOT_FOUND = "MILESTONE_NOT_FOUND",
  PROJECT_NOT_FOUND = "PROJECT_NOT_FOUND",
}

const FeedbackAlreadySubmitted = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Feedback Already Submitted
        </h2>
        <p className="text-gray-600 max-w-md">
          You have already submitted feedback for this milestone. You cannot
          submit feedback multiple times.
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <SecondaryButton
            onClick={() => navigate(routes.projectDetails.generate(projectId!))}
          >
            Back to Project
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

const MilestoneNotFound = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Milestone Not Found
        </h2>
        <p className="text-gray-600 max-w-md">
          The milestone you're looking for doesn't exist or has been removed.
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <SecondaryButton
            onClick={() => navigate(routes.projectDetails.generate(projectId!))}
          >
            Back to Project
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

const ProjectNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Project Not Found
        </h2>
        <p className="text-gray-600 max-w-md">
          The project you're looking for doesn't exist or has been removed.
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <SecondaryButton onClick={() => navigate(routes.projects.path)}>
            Back to Projects
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

const SomethingWentWrong = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Something Went Wrong
        </h2>
        <p className="text-gray-600 max-w-md">
          We encountered an unexpected error. Please try again later.
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <SecondaryButton
            onClick={() => navigate(routes.projectDetails.generate(projectId!))}
          >
            Back to Project
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

const MilestoneFeedbackStatusLoader = () => (
  <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
    <div className="py-12 flex flex-col gap-12 w-full max-w-screen-xl mx-auto px-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <Skeleton.Box className="h-8 w-80 mb-2" /> {/* Project Name */}
          <Skeleton.Box className="h-4 w-48" /> {/* Milestone ID */}
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {/* Back Button */}
        <Skeleton.Box className="h-8 w-32" />
        {/* Feedback Form */}
        <div className="rounded-xl bg-grey-50/10 p-6">
          <Skeleton.Box className="h-6 w-40 mb-4" /> {/* Form Title */}
          <div className="space-y-4">
            <Skeleton.Box className="h-24 w-full" /> {/* Text Area */}
            <div className="flex gap-4">
              <Skeleton.Box className="h-10 w-24" /> {/* Submit Button */}
              <Skeleton.Box className="h-10 w-24" /> {/* Cancel Button */}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

enum FeedbackStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
}

type FeedbackProgress = {
  type: FeedbackType;
  status: FeedbackStatus;
};

enum MilestoneFeedbackStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
}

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

type MilestoneFeedbackProgress = {
  project: {
    id: string;
    name: string;
  };
  milestone: {
    id: string;
    name: string;
  };
  overallStatus: MilestoneFeedbackStatus;
  feedbacks: FeedbackProgress[];
};

const FeedbackAccordionItem = ({
  feedback,
}: {
  feedback: FeedbackProgress;
}) => {
  const headers = [
    {
      value: "Communication",
      identifier: "h1",
      backgroundColor: "#28C76F1F",
      color: "#28C76F",
    },
    {
      value: "Collaboration",
      identifier: "h2",
      backgroundColor: "#23DFEB1F",
      color: "#23DFEB",
    },
    {
      value: "Leadership",
      identifier: "h3",
      backgroundColor: "#0185E41F",
      color: "#0185E4",
    },
    {
      value: "Effectiveness",
      identifier: "h4",
      backgroundColor: "#FFD9661F",
      color: "#FFD966",
    },
    {
      value: "Problem Solving",
      identifier: "h5",
      backgroundColor: "#7367F01F",
      color: "#7367F0",
    },
    {
      value: "Innovation",
      identifier: "h6",
      backgroundColor: "#28C76F1F",
      color: "#28C76F",
    },
  ];

  const firstColumn = [
    { value: "Aaryan", identifier: "r1" },
    { value: "Abinaya", identifier: "r2" },
    { value: "Alaikya", identifier: "r3" },
  ];

  const getFeedbackComponent = (feedbackType: FeedbackType) => {
    switch (feedbackType) {
      case FeedbackType.MANAGER_TO_PEER:
        return <IndividualFeedback />;
      case FeedbackType.MANAGER_TO_TEAM:
        return <TeamFeedback />;
    }
  };

  const IndividualFeedback = () => {
    return (
      <div className="flex flex-col gap-8 py-4 px-6">
        <div className="flex flex-col gap-2">
          <div className="text-lg font-bold text-grey-heading">Ratings</div>
          <ExcelGrid
            headers={headers}
            firstColumn={firstColumn}
            onChange={(matrix) => {
              console.log(matrix);
            }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-lg font-bold text-grey-heading">Comments</div>
          <ExcelGrid headers={headers} firstColumn={firstColumn} />
        </div>
      </div>
    );
  };

  const TeamFeedback = () => {
    return (
      <div>
        <h1>Team Feedback</h1>
      </div>
    );
  };
  return (
    <AccordionItem
      value={feedback.type}
      className="border-0 bg-white rounded-lg shadow-sm w-full"
    >
      <AccordionTrigger className="px-4 hover:no-underline flex items-start gap-4 w-full min-h-[64px] text-lg font-bold">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-lg text-grey-heading font-bold">
              {getFeedbackTypeLabel(feedback.type)}
            </span>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>{getFeedbackComponent(feedback.type)}</AccordionContent>
    </AccordionItem>
  );
};

function GiveMilestoneFeedback() {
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
      <div className="py-12 flex flex-col gap-12 w-full max-w-screen-xl mx-auto px-4">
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
}

export default GiveMilestoneFeedback;
