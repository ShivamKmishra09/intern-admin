import React from "react";
import { Skeleton } from "@trumio/trumio-design-system";

const FeedbackCardSkeleton: React.FC = () => (
  <div className="rounded-xl bg-white flex flex-col gap-2 p-6 shadow-card mb-4">
    <div className="flex items-center gap-4">
      {/* Giver Avatar */}
      {/* <Skeleton.Box className="h-12 w-12 rounded-full" /> */}
      {/* Giver Name */}
      <Skeleton.Box className="h-5 w-32 rounded" />
      {/* Arrow */}
      <Skeleton.Box className="h-4 w-6 rounded mx-2" />
      {/* Receiver Avatar */}
      {/* <Skeleton.Box className="h-12 w-12 rounded-full" /> */}
      {/* Receiver Name */}
      <Skeleton.Box className="h-5 w-32 rounded" />
      {/* Score */}
      <Skeleton.Box className="h-7 w-36 rounded-full ml-4" />
      {/* Feedback Type Badge */}
      <Skeleton.Box className="h-8 w-32 rounded-full ml-4" />
      {/* Milestone Badge */}
      <Skeleton.Box className="h-8 w-40 rounded-full ml-2" />
      {/* Dropdown Arrow */}
      <Skeleton.Box className="h-6 w-6 rounded-full ml-auto" />
    </div>
  </div>
);

const Loader: React.FC = () => (
  <div>
    {[...Array(3)].map((_, idx) => (
      <FeedbackCardSkeleton key={idx} />
    ))}
  </div>
);

export default Loader;
