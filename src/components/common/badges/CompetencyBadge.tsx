import { Competency } from "@/constraints/types/core-types";
import { cn } from "@/lib/utils";

export default function CompetencyTag(props: CompetencyTagProps) {
  const { competency, className } = props;
  return (
    <div
      className={cn(
        `text-xs font-semibold leading-5 px-[9px] py-px rounded-full`,
        className
      )}
      style={{
        color: competency.colorCode,
        backgroundColor: `${competency.colorCode}1F`,
      }}
    >
      {competency.name}
    </div>
  );
}

type CompetencyTagProps = {
  competency: Partial<Competency>;
  className?: string;
};
