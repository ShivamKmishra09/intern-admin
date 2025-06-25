import React, { useState } from "react";
import Markdown from "react-markdown";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import TextButton from "../buttons/TextButton";
import remarkGfm from "remark-gfm";

interface MarkdownCardProps {
  markdown: string;
  seeMore?: boolean;
  previewLines?: number;
  className?: string;
}

const getPreview = (markdown: string, lines: number) => {
  const split = markdown?.split(/\r?\n/);
  if (split.length <= lines) return markdown;
  return split.slice(0, lines).join("\n");
};

const MarkdownCard: React.FC<MarkdownCardProps> = ({
  markdown,
  seeMore = false,
  previewLines = 5,
  className,
}) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = markdown?.split(/\r?\n/).length > previewLines;
  const displayMarkdown =
    seeMore && !expanded && isLong
      ? getPreview(markdown, previewLines) + "\n..."
      : markdown;

  return (
    <div className={cn("markdown-body", className)}>
      <Markdown remarkPlugins={[remarkGfm]}>{displayMarkdown}</Markdown>
      {seeMore && isLong && (
        <TextButton
          icon={
            expanded ? (
              <ChevronUpIcon className="w-4 h-4" />
            ) : (
              <ChevronDownIcon className="w-4 h-4" />
            )
          }
          onClick={() => setExpanded((prev) => !prev)}
          className="text-blue-600 mt-2 cursor-pointer flex items-center gap-1"
          text={expanded ? "See less" : "See more"}
        />
      )}
    </div>
  );
};

export default MarkdownCard;
