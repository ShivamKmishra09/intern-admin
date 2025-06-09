import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft } from "react-feather";
import TextButton from "@/components/common/buttons/TextButton";
import InvitationsList from "./InvitationsList";
import { formatEpochToHumanReadable } from "@/utils/date-utils";
import routes from "@/routes";

const Invitations: React.FC = () => {
  const navigate = useNavigate();

  const formatDate = (timestamp: number): string => {
    return formatEpochToHumanReadable(timestamp);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
          <div className="mb-6">
            <TextButton
              icon={<ArrowLeft size={16} className="text-primary" />}
              text="Back to Users"
              onClick={() => navigate(routes.app_users.generate())}
            />
          </div>

          {/* Invitations Card */}
          <Card className="border-none shadow-none">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Invitations
                  </CardTitle>
                </div>
              </div>
              <CardDescription>
                View all pending user invitations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InvitationsList formatDate={formatDate} />
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Invitations;
