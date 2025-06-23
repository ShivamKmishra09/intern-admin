import { Skeleton } from "@trumio/trumio-design-system";

const MilestoneFeedbackStatusLoader = () => {
  return (
    <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
      <div className="py-12 flex flex-col gap-12 w-full max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <Skeleton.Box className="h-8 w-80 mb-2" /> {/* Project Name */}
            <Skeleton.Box className="h-4 w-48" /> {/* Milestone ID */}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {/* Back Button */}
          <Skeleton.Box className="h-8 w-32" />
          {/* Feedback Form */}
          <div className="rounded-xl bg-grey-50/10 p-6">
            <Skeleton.Box className="h-6 w-40 mb-4" /> {/* Form Title */}
            <div className="space-y-4">
              <Skeleton.Box className="h-24 w-full" /> {/* Text Area */}
              <div className="flex gap-4">
                <Skeleton.Box className="h-10 w-24" /> {/* Submit Button */}
                <Skeleton.Box className="h-10 w-24" /> {/* Cancel Button */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilestoneFeedbackStatusLoader;
