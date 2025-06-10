import { Card, CardHeader } from "@/components/ui/card";
import { useState } from "react";
import TextButton from "@/components/common/buttons/TextButton";
import { MessageSquare, Send } from "lucide-react";
import FeedbackModal from "./FeedbackModal";
import { mockTalentData } from "@/mocks/project-mocks";

const FeedbackList = () => {
  const [feedbackModalType, setFeedbackModalType] = useState<
    null | "received" | "given"
  >(null);
  const openReceived = () => setFeedbackModalType("received");
  const openGiven = () => setFeedbackModalType("given");
  const closeModal = () => setFeedbackModalType(null);
  // Feedback summary stats
  const receivedCount = mockTalentData.feedbacksReceived.length;
  const givenCount = mockTalentData.feedbacksGiven.length;
  const avgReceived = receivedCount
    ? (
        mockTalentData.feedbacksReceived.reduce(
          (acc, f) => acc + f.overallScore,
          0
        ) / receivedCount
      ).toFixed(2)
    : "-";
  const avgGiven = givenCount
    ? (
        mockTalentData.feedbacksGiven.reduce(
          (acc, f) => acc + f.overallScore,
          0
        ) / givenCount
      ).toFixed(2)
    : "-";

  return (
    <Card className="overflow-hidden border-none bg-white">
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h2 className="text-lg text-grey-heading font-bold">Feedbacks</h2>
            <div className="flex gap-4 mt-1 text-sm text-gray-600">
              <span>
                Received:{" "}
                <span className="font-bold text-gray-900">{receivedCount}</span>{" "}
                (Avg: {avgReceived})
              </span>
              <span>
                Given:{" "}
                <span className="font-bold text-gray-900">{givenCount}</span>{" "}
                (Avg: {avgGiven})
              </span>
            </div>
          </div>
          <div className="flex gap-2 mt-2 md:mt-0">
            <TextButton
              text="Received"
              icon={<MessageSquare className="w-4 h-4" />}
              onClick={openReceived}
              iconPosition="left"
              className="text-blue-700 font-medium"
            />
            <TextButton
              text="Given"
              icon={<Send className="w-4 h-4" />}
              onClick={openGiven}
              iconPosition="left"
              className="text-green-700 font-medium"
            />
          </div>
        </div>
      </CardHeader>
      <FeedbackModal
        feedbackModalType={feedbackModalType}
        closeModal={closeModal}
      />
    </Card>
  );
};

export default FeedbackList;
