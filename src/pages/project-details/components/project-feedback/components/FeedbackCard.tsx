import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ParsedFeedbackItem,
  ProjectFeedback,
} from "@/constraints/types/project-details-types";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "@trumio/trumio-design-system";
import { FEEDBACK_TYPES } from "@/static/constants/core-constants";
import { FeedbackType } from "@/constraints/enums/core-enums";
import FeedbackResultCard from "./feedbackResults/FeedbackResultCard";
import RecognitionFeedbackCard from "./feedbackResults/RecognitionCard";
import TeamLeadersSimpleGrid from "./feedbackResults/TeamLeaders";
import AreasOfDevelopmentList from "./feedbackResults/AreasOfDevelopment";
import { getFeedbackTypeColor } from "@/static/content/feedback-content";
import FeedbackQuestionTag from "./FeedbackQuestionTag";
import { FeedbackSkeletonItemType } from "@/constraints/enums/core-enums";

interface FeedbackCardProps {
  feedback: ProjectFeedback;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  const { giver, receiver, isKudos, isWow, feedbackResult, overallScore } =
    feedback;
  // Helper to render the right result card
  const renderFeedbackResult = (item: ParsedFeedbackItem) => {
    switch (item.info?.type) {
      case FeedbackSkeletonItemType.NUMBER_RATING:
        return <FeedbackResultCard result={item} />;
      case FeedbackSkeletonItemType.WOW_GROUP:
        return <RecognitionFeedbackCard feedback={item} />;
      case FeedbackSkeletonItemType.KUDOS_GROUP:
        return <RecognitionFeedbackCard feedback={item} />;
      case FeedbackSkeletonItemType.GRID_CHECKBOX:
        return (
          <TeamLeadersSimpleGrid
            feedback={item}
            teamLeaders={feedback.teamLeaders}
          />
        );
      case FeedbackSkeletonItemType.AREA_CHECKBOX:
        return <AreasOfDevelopmentList feedback={item} />;

      default:
        return (
          <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
            {/* Tag */}
            {item.info?.tag?.text && (
              <FeedbackQuestionTag competency={item.info?.tag} />
            )}
            <div className="font-medium text-gray-800 mb-2">
              {item.info?.title}
            </div>
            <div className="p-2 border border-gray-200 rounded text-gray-700 w-full max-w-3xl">
              {item.value}
            </div>
          </div>
        );
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem
        value={feedback.id}
        className="border-none bg-white rounded-lg shadow-card px-4"
      >
        <AccordionTrigger className="hover:no-underline py-4">
          <div className="flex items-center justify-between w-full pr-4">
            <span className="font-medium flex items-center gap-2">
              <GenericAvatar
                imageUri={giver.imageUri}
                size="xs"
                name={giver.name || ""}
              />
              {giver.name}
              {feedback.type !== FeedbackType.SELF &&
                feedback.type !== FeedbackType.MANAGER_TO_TEAM && (
                  <>
                    <ArrowRight className="w-4 h-4" />
                    <GenericAvatar
                      imageUri={receiver.imageUri}
                      size="xs"
                      name={receiver.name || ""}
                    />
                    {receiver.name}
                  </>
                )}
              <StatusBadge
                type="invitation-sent"
                label={`Overall Score: ${overallScore}`}
              />
            </span>
            <div className="flex items-center gap-2 ml-auto">
              {isKudos && <StatusBadge type="active" label="Kudos" />}
              {isWow && <StatusBadge type="invitation-sent" label="Wow" />}
              <StatusBadge
                type="invitation-sent"
                label={
                  FEEDBACK_TYPES.find((t) => t.value === feedback.type)
                    ?.label || ""
                }
                className={`${getFeedbackTypeColor(feedback.type)}`}
              />
              <StatusBadge
                type="deactivated"
                label={`Milestone ${feedback.milestone.sequence}`}
                className="border border-orange-500 bg-orange-100 text-orange-500"
              />
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 py-2">
            {feedbackResult.map((item: any) => (
              <div key={item.id}>{renderFeedbackResult(item)}</div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FeedbackCard;
