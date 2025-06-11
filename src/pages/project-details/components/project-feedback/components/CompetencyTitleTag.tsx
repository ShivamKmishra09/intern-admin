export default function CompetencyTitleTag(props: CompetencyTitleTagProps) {
  const { competency } = props;
  return (
    <div className="flex mb-4">
      <div
        className={`text-xs font-semibold leading-5 px-[9px] py-px rounded-md`}
        style={{
          color: competency.color,
          backgroundColor: `${competency.backgroundColor}`,
          border: `1px solid ${competency.color}`,
        }}
      >
        {competency.text}
      </div>
    </div>
  );
}

type CompetencyTitleTagProps = {
  competency: {
    text: string;
    color: string;
    backgroundColor: string;
  };
};
