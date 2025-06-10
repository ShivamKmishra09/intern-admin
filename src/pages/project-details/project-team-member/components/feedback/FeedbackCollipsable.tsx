import { Feedback } from "@/constraints/types/project-types";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import FeedbackSummary from "./FeedbackSummary";
import FeedbackCard from "./FeedbackCard";

const FeedbackCollapsible = (feedbacks: Feedback[]) => (
  <Accordion type="multiple" className="space-y-2">
    {feedbacks.map((feedback) => (
      <AccordionItem
        key={feedback.id}
        value={feedback.id}
        className="bg-gray-50 rounded-lg border-none shadow-sm"
      >
        <AccordionTrigger className="px-4 py-2 hover:no-underline">
          {FeedbackSummary(feedback)}
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4">
          {FeedbackCard(feedback)}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

export default FeedbackCollapsible;
