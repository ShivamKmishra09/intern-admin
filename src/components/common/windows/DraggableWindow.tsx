import React, { useRef, ReactNode } from "react";
import Draggable, { DraggableData, DraggableEvent } from "react-draggable";
import { Button } from "@/components/ui/button";
import { Minus, Maximize2, Minimize2, X } from "lucide-react";
import classNames from "classnames";

enum WindowState {
  NORMAL = "normal",
  MINIMIZED = "minimized",
  MAXIMIZED = "maximized",
  CLOSED = "closed",
}

interface DraggableWindowProps {
  children?: ReactNode;
  title?: string;
  defaultPosition?: { x: number; y: number };
  defaultSize?: { width: number; height: number };

  // State management props
  isOpen?: boolean;
  state?: WindowState;
  position?: { x: number; y: number };

  // Event handlers
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onRestore?: () => void;
  onDragStop?: (position: { x: number; y: number }) => void;

  // Customization props
  bounds?:
    | string
    | { left: number; top: number; right: number; bottom: number };
  disabled?: boolean;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;

  // Button visibility
  showMinimizeButton?: boolean;
  showMaximizeButton?: boolean;
  showCloseButton?: boolean;
}

export default function DraggableWindow({
  children,
  title = "PiP Window",
  defaultPosition = { x: 0, y: 0 },
  defaultSize = { width: 320, height: 240 },

  // State management props
  isOpen = true,
  state = WindowState.NORMAL,
  position = defaultPosition,

  // Event handlers
  onClose,
  onMinimize,
  onMaximize,
  onRestore,
  onDragStop,

  // Customization props
  bounds = "parent",
  disabled = false,
  className,
  headerClassName,
  contentClassName,

  // Button visibility
  showMinimizeButton = true,
  showMaximizeButton = true,
  showCloseButton = true,
}: DraggableWindowProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    onClose?.();
  };

  const handleMinimize = () => {
    if (state === WindowState.MINIMIZED) {
      onRestore?.();
    } else {
      onMinimize?.();
    }
  };

  const handleMaximize = () => {
    if (state === WindowState.MAXIMIZED) {
      onRestore?.();
    } else {
      onMaximize?.();
    }
  };

  const handleDragStop = (_e: DraggableEvent, data: DraggableData) => {
    onDragStop?.({ x: data.x, y: data.y });
  };

  if (!isOpen || state === WindowState.CLOSED) return null;

  const isMaximized = state === WindowState.MAXIMIZED;
  const isMinimized = state === WindowState.MINIMIZED;

  return (
    <Draggable
      handle=".header"
      bounds={bounds}
      disabled={isMaximized || disabled}
      nodeRef={nodeRef as React.RefObject<HTMLElement>}
      position={isMaximized ? { x: 0, y: 0 } : position}
      onStop={handleDragStop}
    >
      <div
        className={classNames(
          "fixed z-50 bg-background shadow-lg overflow-hidden border",
          {
            "inset-0 rounded-none": isMaximized,
            [`w-${defaultSize.width} h-${defaultSize.height} rounded-xl`]:
              !isMaximized,
            hidden: isMinimized,
          },
          className
        )}
        ref={nodeRef}
      >
        {/* Header */}
        <div
          className={classNames(
            "header bg-muted p-2 flex items-center justify-between cursor-default",
            headerClassName
          )}
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex gap-1">
            {showMinimizeButton && (
              <Button
                size="icon"
                variant="ghost"
                onClick={handleMinimize}
                aria-label="Minimize window"
              >
                <Minus size={16} />
              </Button>
            )}
            {showMaximizeButton && (
              <Button
                size="icon"
                variant="ghost"
                onClick={handleMaximize}
                aria-label={isMaximized ? "Restore window" : "Maximize window"}
              >
                {isMaximized ? (
                  <Minimize2 size={16} />
                ) : (
                  <Maximize2 size={16} />
                )}
              </Button>
            )}
            {showCloseButton && (
              <Button
                size="icon"
                variant="ghost"
                onClick={handleClose}
                aria-label="Close window"
              >
                <X size={16} />
              </Button>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          className={classNames(
            "overflow-auto",
            {
              "h-[calc(100vh-3rem)]": isMaximized,
              "p-4": !isMaximized,
            },
            contentClassName
          )}
        >
          {children}
        </div>
      </div>
    </Draggable>
  );
}
