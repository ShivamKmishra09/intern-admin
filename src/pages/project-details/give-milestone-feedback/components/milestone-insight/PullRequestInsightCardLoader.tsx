import { Skeleton } from "@/components/ui/skeleton";

const PullRequestInsightCardLoader = () => {
  return (
    <li className="bg-gray-50 rounded px-3 py-2 mb-3">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Skeleton className="h-3 w-10" />
            {/* <span>:</span> */}
            <Skeleton className="h-3 w-8" />
            {/* <span>/100</span> */}
          </div>
        </div>
        <Skeleton className="h-6 w-8 rounded bg-gray-500/60" />
      </div>
      <div className="mt-2">
        <Skeleton className="h-4 w-24 bg-gray-500/60" />
      </div>
    </li>
  );
};

export default PullRequestInsightCardLoader;
