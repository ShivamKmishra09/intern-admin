import { Column } from "@/components/tables/types";
/* eslint-disable react/react-in-jsx-scope */

export const TableHeaders: Column[] = [
  { id: "department", label: "Department name" },
  { id: "identifier", label: "Identifier" },
  { id: "dateCreated", label: "Date Created" },
  { id: "departmentHead", label: "Department Head" },
  {
    id: "epusAvailable",
    label: "EPUs Available",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render: (_value: any, data: any) => (
      <div className="w-8 h-6 text-center rounded-full text-xs font-medium flex items-center justify-center bg-green-100 text-green-700">
        {data.epusAvailable}
      </div>
    ),
  },
  { id: "epusConsumed", label: "EPUs Consumed" },
  { id: "members", label: "Members" },
  { id: "talent", label: "Talent" },
  { id: "cohortsRun", label: "Cohorts Run" },
  { id: "actions", label: "Actions" },
];
