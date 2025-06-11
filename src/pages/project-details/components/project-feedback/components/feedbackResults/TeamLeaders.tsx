import React from "react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";

interface Tag {
  text: string;
  color: string;
  backgroundColor: string;
}

interface TeamMember {
  _id: string;
  first_name: string;
  last_name: string;
  image_uri: string;
  role_name: string;
  user_email: string;
}

interface Info {
  title: string;
  tag: Tag;
  choices?: TeamMember[];
}

interface TeamLeadersFeedback {
  id: string;
  info: Info;
  value: TeamMember[];
}

interface TeamLeadersSimpleGridProps {
  feedback: TeamLeadersFeedback;
}

const TeamLeadersSimpleGrid: React.FC<TeamLeadersSimpleGridProps> = ({
  feedback,
}) => {
  const { info, value } = feedback;

  return (
    <div className="w-full bg-white rounded-lg shadow p-6 space-y-4">
      {/* Tag */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
        style={{
          color: info.tag.color,
          backgroundColor: info.tag.backgroundColor,
          border: `1px solid ${info.tag.color}`,
        }}
      >
        {info.tag.text}
      </div>

      {/* Title */}
      <div className="font-medium text-gray-800 mb-2">{info.title}</div>
      {/* Grid */}
      <div className="flex flex-wrap gap-4">
        {value.map((member) => (
          <div
            key={member._id}
            className="relative rounded-lg border-2 border-gray-200 flex items-center gap-3 p-3"
          >
            {/* Avatar */}
            <GenericAvatar
              imageUri={member.image_uri}
              name={`${member.first_name} ${member.last_name}`}
              size="md"
            />
            {/* Info */}
            <div className="flex flex-col flex-grow">
              <div className="font-semibold text-gray-800 w-full">
                {member.first_name} {member.last_name}
              </div>
              <div className="text-xs text-gray-500">{member.role_name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamLeadersSimpleGrid;
