import { Inbox } from "react-feather"; // Or any icon you prefer

export const ActivityEmptyState = () => (
  <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
    <Inbox size={48} className="mb-4 opacity-40" />
    <div className="text-lg font-medium mb-2">No activity found</div>
    <div className="text-sm">
      System activity will appear here as it happens.
    </div>
  </div>
);
