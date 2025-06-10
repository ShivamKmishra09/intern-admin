import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Feedback } from "@/constraints/types/project-types";
import { mockTalentData } from "@/mocks/project-mocks";
import FeedbackCollapsible from "./FeedbackCollipsable";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";

const FeedbackModal = ({
  feedbackModalType,
  closeModal,
}: {
  feedbackModalType: string | null;
  closeModal: () => void;
}) => {
  return (
    <Dialog open={!!feedbackModalType} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {feedbackModalType === "received"
              ? "Feedbacks Received"
              : "Feedbacks Given"}
          </DialogTitle>
        </DialogHeader>
        <div className="overflow-y-auto max-h-[60vh] mt-2">
          {feedbackModalType === "received" &&
            FeedbackCollapsible(mockTalentData.feedbacksReceived as Feedback[])}
          {feedbackModalType === "given" &&
            FeedbackCollapsible(mockTalentData.feedbacksGiven as Feedback[])}
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <SecondaryButton onClick={closeModal}>Close</SecondaryButton>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
