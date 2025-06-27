import React, { useRef, ReactNode } from "react";
import Draggable, { DraggableData, DraggableEvent } from "react-draggable";
import { Minus, Maximize2, Minimize2, X } from "lucide-react";
import classNames from "classnames";

export enum DraggableWindowState {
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
  state?: DraggableWindowState;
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
  state = DraggableWindowState.NORMAL,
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
    if (state === DraggableWindowState.MINIMIZED) {
      onRestore?.();
    } else {
      onMinimize?.();
    }
  };

  const handleMaximize = () => {
    if (state === DraggableWindowState.MAXIMIZED) {
      onRestore?.();
    } else {
      onMaximize?.();
    }
  };

  const handleDragStop = (_e: DraggableEvent, data: DraggableData) => {
    onDragStop?.({ x: data.x, y: data.y });
  };

  if (!isOpen || state === DraggableWindowState.CLOSED) return null;

  const isMaximized = state === DraggableWindowState.MAXIMIZED;
  const isMinimized = state === DraggableWindowState.MINIMIZED;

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
            "header bg-gray-100 p-3 flex justify-between items-center cursor-default border-b border-grey-border",
            headerClassName
          )}
          onDoubleClick={handleMaximize}
        >
          {/* Left side - Window controls */}
          <div className="flex items-center gap-2">
            {showCloseButton && (
              <button
                onClick={handleClose}
                className="p-0.5 rounded-full bg-red-400 transition-colors flex items-center justify-center"
                aria-label="Close window"
              >
                <X
                  size={8}
                  className="text-black opacity-0 hover:opacity-100 transition-opacity"
                />
              </button>
            )}
            {showMinimizeButton && (
              <button
                onClick={handleMinimize}
                className="p-0.5 rounded-full bg-yellow-400 transition-colors flex items-center justify-center"
                aria-label="Minimize window"
              >
                <Minus
                  size={8}
                  className="text-black opacity-0 hover:opacity-100 transition-opacity"
                />
              </button>
            )}
            {showMaximizeButton && (
              <button
                onClick={handleMaximize}
                className="p-0.5 rounded-full bg-green-500 transition-colors flex items-center justify-center"
                aria-label={isMaximized ? "Restore window" : "Maximize window"}
              >
                {isMaximized ? (
                  <Minimize2
                    size={8}
                    className="text-black opacity-0 hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <Maximize2
                    size={8}
                    className="text-black opacity-0 hover:opacity-100 transition-opacity"
                  />
                )}
              </button>
            )}
          </div>

          {/* Center - Window title */}
          <div className="w-full text-center">
            <span className="text-sm font-medium text-gray-700 truncate">
              {title}
            </span>
          </div>

          {/* Right side - Empty space for balance */}
          <div className="w-16"></div>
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
