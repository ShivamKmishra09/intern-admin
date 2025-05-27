import { Clock } from "lucide-react";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
// Date formatting component
const DateDisplay = ({ date }: { date: number }) => {
  return (
    <span className="text-xs text-gray-500 flex items-center gap-1">
      <Clock size={12} />
      {formatEpochToHumanReadable(date)}
    </span>
  );
};

export default DateDisplay;
