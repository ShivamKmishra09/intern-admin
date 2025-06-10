import { Skeleton } from "@trumio/trumio-design-system";

const ProjectTeamMemberLoader = () => (
  <div className="bg-grey-50/10 min-h-[calc(100vh-70px)]">
    <div className="py-12 flex flex-col gap-12 w-full max-w-screen-xl mx-auto px-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <Skeleton.Box className="h-8 w-80 mb-2" /> {/* Project Name */}
          <Skeleton.Box className="h-4 w-48" /> {/* Project ID */}
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {/* Back Button */}
        <Skeleton.Box className="h-8 w-32" />
        {/* Talent Profile Header */}
        <div className="flex items-center gap-4 bg-grey-50/10 p-4 rounded-xl">
          <Skeleton.Box className="h-16 w-16 rounded-full" /> {/* Avatar */}
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton.Box className="h-5 w-40" /> {/* Name */}
            <Skeleton.Box className="h-4 w-56" /> {/* Email */}
          </div>
          <Skeleton.Box className="h-5 w-32" /> {/* Role */}
          <Skeleton.Box className="h-5 w-32" /> {/* Date Added */}
        </div>
        {/* Talent Progress Card Title */}
        <Skeleton.Box className="h-7 w-60" />
        {/* Feedbacks Card */}
        <div className="rounded-xl bg-grey-50/10 p-6">
          <Skeleton.Box className="h-6 w-32 mb-4" />
          <div className="flex gap-8">
            <Skeleton.Box className="h-4 w-24" />
            <Skeleton.Box className="h-4 w-24" />
          </div>
          <div className="flex gap-4 mt-4">
            <Skeleton.Box className="h-8 w-24" />
            <Skeleton.Box className="h-8 w-24" />
          </div>
        </div>
        {/* Task Planner Card */}
        <div className="rounded-xl bg-grey-50/10 p-6">
          <Skeleton.Box className="h-6 w-40 mb-2" />
          <div className="flex gap-8">
            <Skeleton.Box className="h-4 w-24" />
            <Skeleton.Box className="h-4 w-24" />
            <Skeleton.Box className="h-4 w-24" />
          </div>
        </div>
        {/* Meeting Attendance Card */}
        <div className="rounded-xl bg-grey-50/10 p-6">
          <Skeleton.Box className="h-6 w-56 mb-2" />
          <div className="flex gap-8">
            <Skeleton.Box className="h-4 w-24" />
            <Skeleton.Box className="h-4 w-24" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProjectTeamMemberLoader;
