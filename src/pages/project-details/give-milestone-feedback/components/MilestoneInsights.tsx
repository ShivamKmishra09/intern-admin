import { PanelRightClose } from "lucide-react";
import React, { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Smile, Meh, Frown } from "react-feather";
import ReactMarkdown from "react-markdown";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

interface MilestoneInsightsProps {
  show: boolean;
  onClose: () => void;
}

// Mock data
const talents = [
  { id: "1", name: "Alice Johnson" },
  { id: "2", name: "Bob Smith" },
  { id: "3", name: "Charlie Lee" },
];

const prData = [
  {
    id: "pr1",
    title: "Add authentication module",
    score: 92,
    sonarqube: "A",
    summary:
      "Implemented authentication using JWT.\n- Secure endpoints\n- Added tests\n- Refactored middleware",
  },
  {
    id: "pr2",
    title: "Refactor dashboard UI",
    score: 78,
    sonarqube: "B",
    summary:
      "Improved dashboard layout and accessibility.\n- Used Tailwind\n- Improved ARIA labels\n- Fixed mobile bugs",
  },
  {
    id: "pr3",
    title: "Optimize DB queries",
    score: 65,
    sonarqube: "C",
    summary:
      "Reduced query time by 30%.\n- Added indexes\n- Batched requests\n- Updated ORM configs",
  },
];

const meetingInsights = {
  avgParticipation: 87,
  sentiment: "positive" as "positive" | "neutral" | "negative",
  notes: "Great collaboration overall. Keep up the good work!",
};

const sentimentIcon = {
  positive: <Smile className="text-green-500" size={18} />,
  neutral: <Meh className="text-yellow-500" size={18} />,
  negative: <Frown className="text-red-500" size={18} />,
};

const sonarqubeColors: Record<string, string> = {
  A: "bg-green-500 text-white",
  B: "bg-lime-400 text-white",
  C: "bg-yellow-400 text-white",
  D: "bg-orange-400 text-white",
  E: "bg-red-500 text-white",
};

const MilestoneInsights: React.FC<MilestoneInsightsProps> = ({
  show,
  onClose,
}) => {
  const [selectedTalent, setSelectedTalent] = useState(talents[0].id);

  return (
    <div
      className={`fixed right-0 w-96 bg-white shadow-lg overflow-y-auto z-30 transform transition-transform duration-300 ease-in-out ${show ? "translate-x-0" : "translate-x-full"}`}
      style={{ top: 66, height: "calc(100vh - 66px)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h2 className="text-lg font-semibold">AI Insights</h2>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Close AI Insights"
        >
          <PanelRightClose size={20} />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-6">
        {/* Talent Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Talent
          </label>
          <Select value={selectedTalent} onValueChange={setSelectedTalent}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a talent" />
            </SelectTrigger>
            <SelectContent>
              {talents.map((talent) => (
                <SelectItem key={talent.id} value={talent.id}>
                  {talent.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Accordion Sections */}
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={["pull-requests", "meeting-insights", "notes"]}
        >
          {/* Pull Requests */}
          <AccordionItem value="pull-requests">
            <AccordionTrigger>Pull Requests</AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {prData.map((pr) => (
                  <li key={pr.id} className="bg-gray-50 rounded px-3 py-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-800">
                          {pr.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          Score:{" "}
                          <span className="font-semibold">{pr.score}/100</span>
                        </div>
                      </div>
                      <span
                        className={`ml-2 px-2 py-1 rounded text-xs font-bold ${sonarqubeColors[pr.sonarqube]}`}
                      >
                        {pr.sonarqube}
                      </span>
                    </div>
                    {/* PR Summary Toggle */}
                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm text-blue-600 hover:underline select-none">
                        Show Summary
                      </summary>
                      <div className="prose prose-sm text-gray-700 mt-2">
                        <ReactMarkdown>{pr.summary}</ReactMarkdown>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          {/* Meeting Insights */}
          <AccordionItem value="meeting-insights">
            <AccordionTrigger>Meetings Insights</AccordionTrigger>
            <AccordionContent>
              <div className="flex items-center gap-4 mb-2">
                <span className="text-sm text-gray-600">
                  Avg. Participation:
                </span>
                <span className="font-bold text-gray-900">
                  {meetingInsights.avgParticipation}%
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-600">User Sentiment:</span>
                <span className="flex items-center gap-1 font-bold">
                  {sentimentIcon[meetingInsights.sentiment]}
                  {meetingInsights.sentiment.charAt(0).toUpperCase() +
                    meetingInsights.sentiment.slice(1)}
                </span>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Notes */}
          <AccordionItem value="notes">
            <AccordionTrigger>Notes</AccordionTrigger>
            <AccordionContent>
              <div className="bg-gray-50 rounded px-3 py-2 text-gray-700 text-sm">
                {meetingInsights.notes}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default MilestoneInsights;
