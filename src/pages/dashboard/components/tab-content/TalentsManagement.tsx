import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TalentsManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>Talents Management</CardTitle>
      <CardDescription>View and manage all talents</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">
          Talents management interface would go here
        </p>
      </div>
    </CardContent>
  </Card>
);

export default TalentsManagement;
