import { Badge } from "@/components/ui/badge";

// Progress indicator component
const TodoProgress = ({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) => {
  const completionPercentage = Math.round((completed / total) * 100 || 0);

  const badgeVariants: {
    threshold: number;
    variant: "destructive" | "default" | "secondary" | "outline";
  }[] = [
    { threshold: 30, variant: "destructive" },
    { threshold: 70, variant: "default" },
    { threshold: 101, variant: "secondary" },
  ];

  const badgeVariant =
    badgeVariants.find((b) => completionPercentage < b.threshold)?.variant ||
    "secondary";

  return (
    <div className="flex items-center gap-2">
      <Badge variant="outline" className="font-medium">
        {completed}/{total} completed
      </Badge>
      <Badge variant={badgeVariant} className="font-medium">
        {completionPercentage}%
      </Badge>
    </div>
  );
};

export default TodoProgress;
