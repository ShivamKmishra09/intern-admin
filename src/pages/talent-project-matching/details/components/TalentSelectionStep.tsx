import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Search } from "react-feather";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";

interface Talent {
  id: number;
  name: string;
  email: string;
  skills: string[];
}

interface TalentSelectionStepProps {
  talents: Talent[];
  onEvaluate: (selectedTalents: number[]) => void;
}

const TalentSelectionStep: React.FC<TalentSelectionStepProps> = ({
  talents,
  onEvaluate,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTalents, setSelectedTalents] = useState<number[]>([]);

  const filteredTalents = talents.filter(
    (talent) =>
      talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      talent.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const handleTalentSelect = (talentId: number) => {
    setSelectedTalents((prev) =>
      prev.includes(talentId)
        ? prev.filter((id) => id !== talentId)
        : [...prev, talentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTalents.length === filteredTalents.length) {
      setSelectedTalents([]);
    } else {
      setSelectedTalents(filteredTalents.map((talent) => talent.id));
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>
        <CardTitle>Select Talents for Evaluation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={16}
              />
              <Input
                placeholder="Search talents by name, email, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button
              variant="outline"
              onClick={handleSelectAll}
              className="whitespace-nowrap"
            >
              {selectedTalents.length === filteredTalents.length
                ? "Deselect All"
                : "Select All"}
            </Button>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {filteredTalents.map((talent) => (
              <div
                key={talent.id}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Checkbox
                  checked={selectedTalents.includes(talent.id)}
                  onCheckedChange={() => handleTalentSelect(talent.id)}
                />
                <div className="flex-1">
                  <p className="font-medium">{talent.name}</p>
                  <p className="text-sm text-gray-500">{talent.email}</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {talent.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4">
            <p className="text-sm text-gray-500">
              {selectedTalents.length} talents selected
            </p>
            <PrimaryButton
              onClick={() => onEvaluate(selectedTalents)}
              disabled={selectedTalents.length === 0}
            >
              Start Evaluation
            </PrimaryButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentSelectionStep;
