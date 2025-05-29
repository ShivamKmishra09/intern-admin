import React from "react";
import { Video } from "lucide-react";

const EmptyMeeting: React.FC<{}> = () => (
  <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-200">
    <Video size={48} className="mx-auto mb-4 opacity-30" />
    <p className="font-medium">No meetings found</p>
    <p className="text-sm mt-1">
      Team meetings will appear here once scheduled
    </p>
  </div>
);

export default EmptyMeeting;
