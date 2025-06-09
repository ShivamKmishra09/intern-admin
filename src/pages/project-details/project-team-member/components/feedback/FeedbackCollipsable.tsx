import { Feedback } from "@/constraints/types/project-types";
import {
  Accordion as InnerAccordion,
  AccordionItem as InnerAccordionItem,
  AccordionTrigger as InnerAccordionTrigger,
  AccordionContent as InnerAccordionContent,
} from "@/components/ui/accordion";
import FeedbackSummary from "./FeedbackSummary";
import FeedbackCard from "./FeedbackCard";

const FeedbackCollapsible = (feedbacks: Feedback[]) => (
  <InnerAccordion type="multiple" className="space-y-2">
    {feedbacks.map((feedback) => (
      <InnerAccordionItem
        key={feedback.id}
        value={feedback.id}
        className="bg-gray-50 rounded-lg border-none shadow-sm"
      >
        <InnerAccordionTrigger className="px-4 py-2 hover:no-underline">
          {FeedbackSummary(feedback)}
        </InnerAccordionTrigger>
        <InnerAccordionContent className="px-4 pb-4">
          {FeedbackCard(feedback)}
        </InnerAccordionContent>
      </InnerAccordionItem>
    ))}
  </InnerAccordion>
);

export default FeedbackCollapsible;
