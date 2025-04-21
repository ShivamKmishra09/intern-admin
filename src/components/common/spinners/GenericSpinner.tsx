import { cn } from "@/lib/utils";

type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";

const spinnerSizes: Record<SpinnerSize, string> = {
  xs: "min-w-[16px] min-h-[16px] border-2",
  sm: "min-w-[20px] min-h-[20px] border-2",
  md: "min-w-[24px] min-h-[24px] border-3",
  lg: "min-w-[32px] min-h-[32px] border-4",
  xl: "min-w-[48px] min-h-[48px] border-4",
};

export default function GenericSpinner(props: GenericSpinnerProps) {
  const { className, size = "md" } = props;

  return (
    <div className="flex justify-center items-center h-full">
      <div
        className={cn(
          "w-full h-full animate-spin aspect-square border-primary",
          spinnerSizes[size],
          "border-t-transparent rounded-full",
          className
        )}
      ></div>
    </div>
  );
}

type GenericSpinnerProps = {
  className?: string;
  size?: SpinnerSize;
};
