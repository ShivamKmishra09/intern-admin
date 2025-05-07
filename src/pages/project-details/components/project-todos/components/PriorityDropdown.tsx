import { Check, ArrowUp, ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PriorityDropdown = ({
  todoId,
  currentPriority,
  changePriority,
}: {
  todoId: string;
  currentPriority: string;
  changePriority: (id: string, priority: "High" | "Medium" | "Low") => void;
}) => {
  const priorityOptions = [
    { value: "High", color: "text-error", icon: <ArrowUp size={16} /> },
    { value: "Medium", color: "text-orange", icon: <ArrowRight size={16} /> },
    { value: "Low", color: "text-success", icon: <ArrowDown size={16} /> },
  ];

  const currentOption =
    priorityOptions.find((option) => option.value === currentPriority) ||
    priorityOptions[1];

  return (
    <DropdownMenu>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className={`h-8 w-8 p-0 ${currentOption.color}`}
              >
                {currentOption.icon}
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>Change priority</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DropdownMenuContent align="end">
        {priorityOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() =>
              changePriority(todoId, option.value as "High" | "Medium" | "Low")
            }
            className={option.color}
          >
            {option.icon}
            <span className="ml-2">{option.value}</span>
            {currentPriority === option.value && (
              <Check className="ml-2 h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PriorityDropdown;
