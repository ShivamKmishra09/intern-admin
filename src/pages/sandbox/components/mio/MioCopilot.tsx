import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, Loader2, Sparkles, Code, Users } from "lucide-react";
import { Message, SuggestedPrompt } from "@/constraints/types/mio";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { Project } from "@/constraints/types/mio";

const MioCopilot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hi! I'm Mio, your AI copilot assistant. I can help you generate and manage projects. What would you like to do?",
      timestamp: new Date(),
      showSuggestions: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [suggestedPrompts] = useState<SuggestedPrompt[]>([
    { text: "Generate a new project", icon: <Sparkles size={14} /> },
    { text: "Show project templates", icon: <Code size={14} /> },
    { text: "Help with team matching", icon: <Users size={14} /> },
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
      lowercaseInput.includes("generate") ||
      lowercaseInput.includes("new project")
    ) {
      return "I'll help you create a new project. Could you tell me about your team's skills and preferences?";
    }

    if (
      lowercaseInput.includes("template") ||
      lowercaseInput.includes("show")
    ) {
      return "I can show you some project templates. What type of project are you interested in?";
    }

    if (
      lowercaseInput.includes("team") ||
      lowercaseInput.includes("matching")
    ) {
      return "I can help with team matching. What are your team's key skills and experience levels?";
    }

    return "I can help you with project generation, templates, or team matching. What would you like to explore?";
  };

  const generateProjectSuggestion = () => {
    const projectSuggestion: Message = {
      id: (Date.now() + 2).toString(),
      type: "project",
      content: "Here's a project suggestion based on your requirements:",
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

  const handlePromptClick = (text: string) => {
    setInput(text);
    handleSend();
  };

  const handleProjectAction = (
    _project: Project,
    action: "approve" | "reject"
  ) => {
    if (action === "approve") {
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

  return (
    <Card className="h-[700px] flex flex-col border-0 shadow-none">
      <CardHeader className="border-b py-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="text-primary" size={18} />
          Mio Copilot
          <Badge
            variant="secondary"
            className="text-xs font-normal bg-primary/10 text-primary"
          >
            Experimental
          </Badge>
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
                <MessageBubble
                  message={message}
                  onPromptClick={handlePromptClick}
                  onProjectAction={handleProjectAction}
                  suggestedPrompts={suggestedPrompts}
                />
              </div>
            ))}
            {(isTyping || isGenerating) && (
              <TypingIndicator isGenerating={isGenerating} />
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="border-t p-3">
        <div className="flex w-full gap-2">
          <Input
            placeholder="Tell me what you need..."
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

export default MioCopilot;
