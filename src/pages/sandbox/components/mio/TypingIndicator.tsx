import React from "react";
import { Bot } from "lucide-react";

interface TypingIndicatorProps {
  isGenerating?: boolean;
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ isGenerating }) => (
  <div className="flex justify-start">
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
      <div className="flex items-center gap-2">
        <Bot size={12} className="text-primary" />
        <span className="text-xs font-medium">
          {isGenerating ? "Generating suggestion..." : "Typing..."}
        </span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
        </div>
      </div>
    </div>
  </div>
);

export default TypingIndicator;
