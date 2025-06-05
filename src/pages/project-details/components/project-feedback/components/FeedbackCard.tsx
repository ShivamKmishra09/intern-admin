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
import { StatusBadge } from "@trumio/trumio-design-system";
import { Badge } from "@/components/ui/badge";

interface FeedbackCardProps {
  feedback: ProjectFeedback;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  const { giver, receiver, isKudos, isWow, feedbackResult } = feedback;
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem
        value={feedback.giver.userId + feedback.receiver.userId}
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
              {giver.name} →
              <GenericAvatar
                imageUri={receiver.imageUri}
                size="xs"
                name={receiver.name || ""}
              />
              {receiver.name}
            </span>
            <div className="flex items-center gap-2 ml-auto">
              {isKudos && <StatusBadge type="active" label="Kudos" />}
              {isWow && <StatusBadge type="invitation-sent" label="Wow" />}
              <Badge
                variant="outline"
                className="text-xs bg-blue-50 text-blue-700 border-blue-200"
              >
                {feedback.type}
              </Badge>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 pb-4">
            {feedbackResult.map((item: ParsedFeedbackItem) => (
              <div key={item.key} className="p-2 rounded bg-gray-50 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800">
                    {item.displayName}:
                  </span>
                  <span className="text-gray-700">{String(item.value)}</span>
                </div>
                {item.comment && (
                  <div className="text-xs text-gray-500 mt-1 pl-2 border-l-2 border-gray-200">
                    {item.comment}
                  </div>
                )}
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FeedbackCard;
