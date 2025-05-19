import React from "react";
import { Button } from "@/components/ui/button";
import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { MessageBubbleProps } from "@/constraints/types/mio";
import ProjectCard from "./ProjectCard";

const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onPromptClick,
  onProjectAction,
  suggestedPrompts,
}) => {
  if (message.type === "project" && message.project) {
    return (
      <ProjectCard
        project={message.project}
        onProjectAction={onProjectAction}
      />
    );
  }

  return (
    <div
      className={cn(
        "max-w-[80%] rounded-lg p-3",
        message.type === "user"
          ? "bg-primary text-white ml-auto"
          : "bg-gray-50 border border-gray-100",
        "hover:shadow-sm transition-shadow"
      )}
    >
      <div className="flex items-center gap-2 mb-1 text-xs">
        {message.type === "user" ? (
          <User size={12} />
        ) : (
          <Bot size={12} className="text-primary" />
        )}
        <span className="font-medium">
          {message.type === "user" ? "You" : "Mio"}
        </span>
        <span className="opacity-70 ml-auto">
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
      <p className="text-sm">{message.content}</p>
      {message.showSuggestions && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestedPrompts.map((prompt, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={() => onPromptClick(prompt.text)}
            >
              {prompt.icon}
              <span className="ml-1">{prompt.text}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
