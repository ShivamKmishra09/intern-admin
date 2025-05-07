import { Clock } from "lucide-react";

// Date formatting component
const DateDisplay = ({ date }: { date: string }) => {
  const formatDate = (date: string) => {
    const todoDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (todoDate.toDateString() === today.toDateString()) {
      return "Today";
    } else if (todoDate.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return todoDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    }
  };

  return (
    <span className="text-xs text-gray-500 flex items-center gap-1">
      <Clock size={12} />
      {formatDate(date)}
    </span>
  );
};

export default DateDisplay;
