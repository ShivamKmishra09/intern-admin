import React, { useState } from "react";
import DraggableWindow from "@/components/common/windows/DraggableWindow";

interface DraggableFeedbackWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

const DraggableFeedbackWindow: React.FC<DraggableFeedbackWindowProps> = ({
  isOpen,
  onClose,
}) => {
  const [windowState, setWindowState] = useState<
    "normal" | "minimized" | "maximized" | "closed"
  >("normal");
  const [windowPosition, setWindowPosition] = useState({ x: 100, y: 100 });

  const handleClose = () => {
    setWindowState("closed");
    onClose();
  };

  return (
    <DraggableWindow
      title="Milestone Feedback"
      isOpen={isOpen}
      state={windowState as any}
      position={windowPosition}
      onClose={handleClose}
      onMinimize={() => setWindowState("minimized")}
      onMaximize={() => setWindowState("maximized")}
      onRestore={() => setWindowState("normal")}
      onDragStop={setWindowPosition}
      defaultSize={{ width: 400, height: 300 }}
      bounds="body"
    >
      <div>
        <h1>Hello from Draggable Window!</h1>
        <p>This window can be dragged, minimized, maximized, and closed.</p>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          onClick={handleClose}
        >
          Close Window
        </button>
      </div>
    </DraggableWindow>
  );
};

export default DraggableFeedbackWindow;
