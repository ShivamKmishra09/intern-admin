import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Add Todo Form component
const AddTodoForm = ({
  newTodoText,
  setNewTodoText,
  addTodo,
  inputRef,
}: {
  newTodoText: string;
  setNewTodoText: (text: string) => void;
  addTodo: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) => {
  return (
    <div className="flex gap-2">
      <Input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        placeholder="Add a new todo..."
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTodo();
        }}
        className="flex-1"
      />
      <Button
        onClick={addTodo}
        className="flex items-center gap-1 bg-primary hover:bg-primary/90"
      >
        <Plus size={16} />
        Add
      </Button>
    </div>
  );
};

export default AddTodoForm;
