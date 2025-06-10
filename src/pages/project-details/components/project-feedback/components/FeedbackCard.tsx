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
import ExpandableText from "@/components/common/cards/ExpandableText";
import { FEEDBACK_TYPES } from "@/static/constants/core-constants";
import {
  FeedbackType,
  FeedbackResultKey,
} from "@/constraints/enums/core-enums";
import CompetencyTag from "@/components/common/badges/CompetencyBadge";

interface FeedbackCardProps {
  feedback: ProjectFeedback;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  const {
    giver,
    receiver,
    isKudos,
    isWow,
    feedbackResult,
    teamLeaders,
    overallScore,
  } = feedback;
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
                type="deactivated"
                label={
                  FEEDBACK_TYPES.find((t) => t.value === feedback.type)
                    ?.label || ""
                }
              />
              <StatusBadge
                type="deactivated"
                label={`Milestone ${feedback.milestone.sequence}`}
              />
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 py-2">
            {feedbackResult.map((item: ParsedFeedbackItem) => (
              <div
                key={item.id}
                className="px-4 py-2 rounded bg-gray-50 flex flex-col gap-y-4"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800">
                    {item.info?.title}:
                  </span>
                  {item.info?.name ===
                  FeedbackResultKey.AREAS_OF_DEVELOPMENT ? (
                    <span className="text-gray-700">
                      {item.value.map((area: string) => (
                        <StatusBadge key={area} type="expired" label={area} />
                      ))}
                    </span>
                  ) : item.info?.name ===
                    FeedbackResultKey.QUALITATIVE_FEEDBACK ? (
                    <span className="text-gray-700">
                      <ExpandableText charLimit={210}>
                        {item.value}
                      </ExpandableText>
                    </span>
                  ) : (
                    <span className="text-gray-700">
                      <StatusBadge
                        type="invitation-sent"
                        label={String(item.value)}
                      />
                    </span>
                  )}
                </div>
                {item.comment && (
                  <div className="text-xs text-gray-500 pl-2 border-l-2 border-gray-200">
                    <ExpandableText charLimit={220}>
                      {item.comment}
                    </ExpandableText>
                  </div>
                )}
                {item.competencies && (
                  <div className="flex items-center gap-2">
                    {item.competencies.map((competency) => (
                      <CompetencyTag competency={competency} />
                    ))}
                  </div>
                )}
              </div>
            ))}
            {teamLeaders && (
              <div className="pl-2 rounded bg-gray-50 flex items-center gap-2">
                <span className="font-medium text-gray-800 pr-2">
                  Top Leaders:
                </span>
                {teamLeaders.map((leader) => (
                  <div
                    key={leader.id}
                    className=" bg-gray-50 flex items-center gap-2 p-2"
                  >
                    <GenericAvatar
                      imageUri={leader.imageUri}
                      size="xs"
                      name={leader.firstName || ""}
                    />
                    {leader.firstName} {leader.lastName}
                  </div>
                ))}
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FeedbackCard;
