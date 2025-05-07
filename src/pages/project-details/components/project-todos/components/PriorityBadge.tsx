import { Badge } from "@/components/ui/badge";
import { Flag, ArrowUp, ArrowDown, ArrowRight } from "lucide-react";

const PriorityBadge = ({ priority }: { priority: string }) => {
  const priorityConfig = {
    High: {
      color: "text-error",
      bgColor: "bg-error/10",
      icon: <ArrowUp size={12} />,
    },
    Medium: {
      color: "text-orange",
      bgColor: "bg-orange/10",
      icon: <ArrowRight size={12} />,
    },
    Low: {
      color: "text-success",
      bgColor: "bg-success/10",
      icon: <ArrowDown size={12} />,
    },
    default: {
      color: "text-gray-500",
      bgColor: "bg-gray-100",
      icon: <Flag size={12} />,
    },
  };

  const { color, bgColor, icon } =
    priorityConfig[priority as keyof typeof priorityConfig] ||
    priorityConfig.default;

  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium flex items-center gap-1 ${color} ${bgColor} border-0`}
    >
      {icon}
      {priority}
    </Badge>
  );
};

export default PriorityBadge;
