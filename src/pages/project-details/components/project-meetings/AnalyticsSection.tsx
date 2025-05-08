import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { chartData, participants } from "../../../../mocks/project-meeting";

const AnalyticsSection: React.FC = () => {
  const [currentChartIndex, _setCurrentChartIndex] = useState(0);
  const [selectedParticipant, setSelectedParticipant] = useState(
    participants[0]
  );

  const currentChart = chartData[currentChartIndex];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {currentChart.id === "sentiment-analysis" && (
            <DropdownMenu>
              <DropdownMenuTrigger className="border-grey-border" asChild>
                <Button variant="outline" size="sm" className="h-9">
                  {selectedParticipant}
                  <ChevronDown size={16} className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="border-grey-border" align="start">
                {participants.map((participant) => (
                  <DropdownMenuItem
                    key={participant}
                    onClick={() => setSelectedParticipant(participant)}
                  >
                    {participant}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      <div>
        <div className="w-full max-w-4xl">
          {currentChart.component(selectedParticipant)}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSection;
