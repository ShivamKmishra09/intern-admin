import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Send,
  Bot,
  User,
  CheckCircle,
  XCircle,
  Sparkles,
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Users,
  BarChart2,
} from "lucide-react";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  type: "user" | "bot" | "project";
  content: string;
  timestamp: Date;
  project?: Project;
  showSuggestions?: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  status: "pending" | "approved" | "rejected";
  timestamp: Date;
  skills: string[];
  teamSize: number;
  duration: string;
  complexity: "low" | "medium" | "high";
  estimatedHours: number;
  suggestedTeam: string[];
}

interface SuggestedPrompt {
  text: string;
  icon: React.ReactNode;
}

interface CopilotChatStepProps {
  onProjectApproved: (project: Project) => void;
  onProjectRejected: (project: Project) => void;
}

const CopilotChatStep: React.FC<CopilotChatStepProps> = ({
  onProjectApproved,
  onProjectRejected,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hi! I'm your project matching copilot. To help you find the perfect project, could you share some information about your team?",
      timestamp: new Date(),
      showSuggestions: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [suggestedPrompts] = useState<SuggestedPrompt[]>([
    { text: "Share team's skill set", icon: <Users size={14} /> },
    { text: "Describe ideal project", icon: <Sparkles size={14} /> },
    { text: "Specify team size", icon: <BarChart2 size={14} /> },
  ]);

  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    };

    scrollToBottom();
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages, isTyping, isGenerating]);

  const generateResponse = (userInput: string) => {
    const lowercaseInput = userInput.toLowerCase();

    if (
      lowercaseInput.includes("skill") ||
      lowercaseInput.includes("experience")
    ) {
      return "Thanks for sharing! What's your preferred project duration and complexity level?";
    }

    if (lowercaseInput.includes("team") || lowercaseInput.includes("size")) {
      return "Got it. Could you tell me about the team's technical expertise and main skills?";
    }

    if (lowercaseInput.includes("project") || lowercaseInput.includes("work")) {
      return "I see. Are there any specific technologies or frameworks your team prefers to work with?";
    }

    return "Could you tell me more about your team's experience level and preferred project type?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const response = generateResponse(input);
    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: response,
      timestamp: new Date(),
    };

    setTimeout(
      () => {
        setMessages((prev) => [...prev, botResponse]);
        setIsTyping(false);

        if (messages.length > 4) {
          setIsGenerating(true);
          setTimeout(() => {
            setMessages((prev) => [...prev, generateProjectSuggestion()]);
            setIsGenerating(false);
          }, 2000);
        }
      },
      Math.min(response.length * 30, 2000)
    );
  };

  const generateProjectSuggestion = () => {
    const projectSuggestion: Message = {
      id: (Date.now() + 2).toString(),
      type: "project",
      content: "Here's a project suggestion based on your team's skills:",
      timestamp: new Date(),
      project: {
        id: Date.now().toString(),
        title: "AI-Powered Customer Service Platform",
        description:
          "Build an intelligent customer service platform that uses AI to automate responses and improve customer satisfaction. The platform will include natural language processing, sentiment analysis, and automated ticket routing.",
        status: "pending",
        timestamp: new Date(),
        skills: ["AI/ML", "Full Stack", "Cloud", "UI/UX", "DevOps"],
        teamSize: 4,
        duration: "3 months",
        complexity: "high",
        estimatedHours: 1200,
        suggestedTeam: [
          "John Doe",
          "Jane Smith",
          "Alex Johnson",
          "Emily Davis",
        ],
      },
    };
    return projectSuggestion;
  };

  const handleProjectAction = (
    project: Project,
    action: "approve" | "reject"
  ) => {
    if (action === "approve") {
      onProjectApproved(project);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "bot",
          content:
            "Great choice! I've approved this project. Would you like to see more suggestions or refine this one further?",
          timestamp: new Date(),
        },
      ]);
    } else {
      onProjectRejected(project);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "bot",
          content:
            "I understand this project isn't a good fit. Let me generate another suggestion based on your feedback.",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const getComplexityBadge = (complexity: Project["complexity"]) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
    };
    return (
      <Badge className={colors[complexity]}>
        {complexity.charAt(0).toUpperCase() + complexity.slice(1)} Complexity
      </Badge>
    );
  };

  const renderProjectCard = (project: Project) => (
    <div className="bg-white rounded-lg p-6 space-y-4 border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary mb-1">
            <Sparkles size={16} />
            <span className="font-medium">Project Suggestion</span>
          </div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
        </div>
        {getComplexityBadge(project.complexity)}
      </div>

      <p className="text-gray-600">{project.description}</p>

      <Separator />

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-medium mb-2">Project Details</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Duration</span>
              <span className="font-medium">{project.duration}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Team Size</span>
              <span className="font-medium">{project.teamSize} members</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Effort</span>
              <span className="font-medium">
                {project.estimatedHours} hours
              </span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-2">Required Skills</h4>
          <div className="flex flex-wrap gap-1">
            {project.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-sm font-medium mb-2">Suggested Team</h4>
        <div className="flex flex-wrap gap-2">
          {project.suggestedTeam.map((member) => (
            <Badge key={member} variant="outline" className="bg-gray-50">
              {member}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                onClick={() => handleProjectAction(project, "reject")}
                className="flex items-center gap-2"
              >
                <ThumbsDown size={16} /> Not Suitable
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Generate a different project suggestion</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                onClick={() => handleProjectAction(project, "approve")}
                className="flex items-center gap-2"
              >
                <ThumbsUp size={16} /> Perfect Match
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Select this project for the team</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  const renderMessage = (message: Message) => {
    if (message.type === "project" && message.project) {
      return renderProjectCard(message.project);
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
            {message.type === "user" ? "You" : "Copilot"}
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
                onClick={() => {
                  setInput(prompt.text);
                  handleSend();
                }}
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

  return (
    <Card className="h-[700px] flex flex-col border-0 shadow-none">
      <CardHeader className="border-b py-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="text-primary" size={18} />
          Project Matching Copilot
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-4">
        <ScrollArea ref={scrollRef} className="h-full pr-4 overflow-y-auto">
          <div className="space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {renderMessage(message)}
              </div>
            ))}
            {(isTyping || isGenerating) && (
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
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="border-t p-3">
        <div className="flex w-full gap-2">
          <Input
            placeholder="Tell me about your team..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping || isGenerating}
            size="icon"
          >
            {isTyping || isGenerating ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Send size={16} />
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CopilotChatStep;
