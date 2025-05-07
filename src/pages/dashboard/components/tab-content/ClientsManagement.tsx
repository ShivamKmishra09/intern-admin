import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ClientsManagement: React.FC = () => (
  <Card>
    <CardHeader>
      <CardTitle>Clients Management</CardTitle>
      <CardDescription>View and manage all clients</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
        <p className="text-gray-500">
          Clients management interface would go here
        </p>
      </div>
    </CardContent>
  </Card>
);

export default ClientsManagement;
