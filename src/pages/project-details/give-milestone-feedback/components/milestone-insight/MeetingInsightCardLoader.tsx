import { Skeleton } from "@/components/ui/skeleton";

const MeetingInsightCardLoader = () => {
  return (
    <li className="bg-gray-50 rounded px-3 py-2 mb-3">
      <div className="prose prose-sm text-gray-700 mt-2">
        <div className="space-y-2 mb-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-10/12" />
          <Skeleton className="h-4 w-9/12" />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Skeleton className="h-7 w-7 rounded-full" />
          <Skeleton className="h-5 w-24 rounded" />
        </div>
      </div>
    </li>
  );
};

export default MeetingInsightCardLoader;
