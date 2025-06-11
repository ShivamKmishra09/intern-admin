import React from "react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { TeamLeader } from "@/constraints/types/project-details-types";
import { ParsedFeedbackItem } from "@/constraints/types/project-details-types";

interface TeamLeadersSimpleGridProps {
  feedback: ParsedFeedbackItem;
  teamLeaders?: TeamLeader[];
}

const TeamLeadersSimpleGrid: React.FC<TeamLeadersSimpleGridProps> = ({
  feedback,
  teamLeaders,
}) => {
  const { info } = feedback;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
        style={{
          color: info?.tag?.color,
          backgroundColor: info?.tag?.backgroundColor,
          border: `1px solid ${info?.tag?.color}`,
        }}
      >
        {info?.tag?.text}
      </div>

      {/* Title */}
      <div className="font-medium text-gray-800 mb-2">{info?.title}</div>
      {/* Grid */}
      <div className="flex flex-wrap gap-4">
        {teamLeaders?.map((member) => (
          <div
            key={member.id}
            className="relative rounded-lg border-2 border-gray-200 flex items-center gap-3 p-3"
          >
            {/* Avatar */}
            <GenericAvatar
              imageUri={member.imageUri}
              name={`${member.firstName} ${member.lastName}` || ""}
              size="sm"
            />
            {/* Info */}
            <div className="flex flex-col flex-grow">
              <div className="font-semibold text-gray-800 w-full">
                {member.firstName} {member.lastName}
              </div>
              <div className="text-xs text-gray-500">{member.roleName}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamLeadersSimpleGrid;
