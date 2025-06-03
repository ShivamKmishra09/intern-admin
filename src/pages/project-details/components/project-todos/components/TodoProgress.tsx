import { StatusBadge } from "@trumio/trumio-design-system";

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
    type: "expired" | "invitation-sent" | "active" | "deactivated";
  }[] = [
    { threshold: 30, type: "expired" },
    { threshold: 70, type: "invitation-sent" },
    { threshold: 101, type: "active" },
  ];

  const badgeVariant =
    badgeVariants.find((b) => completionPercentage < b.threshold)?.type ||
    "deactivated";

  return (
    <div className="flex items-center gap-2">
      <StatusBadge
        label={`${completed}/${total} completed`}
        type="deactivated"
      />
      <StatusBadge label={`${completionPercentage}%`} type={badgeVariant} />
    </div>
  );
};

export default TodoProgress;
