import React from "react";
import { MessageCircle } from "lucide-react";

const EmptyFeedback: React.FC<{}> = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <MessageCircle size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No feedbacks found</p>
    <p className="text-sm mt-1">Feedback will appear here once given</p>
  </div>
);

export default EmptyFeedback;
