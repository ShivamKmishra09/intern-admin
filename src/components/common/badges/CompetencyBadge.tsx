import { Competency } from "@/constraints/types/core-types";

export default function CompetencyTag(props: CompetencyTagProps) {
  const { competency } = props;
  return (
    <div
      className={`text-xs font-semibold leading-5 px-[9px] py-px rounded-full`}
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
};
