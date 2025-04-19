import { cn } from "@/lib/utils";

export default function GenericSpinner(props: GenericSpinnerProps) {
  const { className } = props;
  return (
    <div className="flex justify-center items-center h-full">
      <div
        className={cn(
          "w-full h-full min-w-[20px] min-h-[20px] animate-spin aspect-square border-primary",
          className,
          "border-t-transparent border-4 rounded-full"
        )}
      ></div>
    </div>
  );
}

type GenericSpinnerProps = {
  className?: string;
};
