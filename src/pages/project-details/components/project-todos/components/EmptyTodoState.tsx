import { CheckSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

// Empty state component
const EmptyTodoState = ({
  hasTodos,
  onCreateTodo,
}: {
  hasTodos: boolean;
  onCreateTodo: () => void;
}) => {
  return (
    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
      <CheckSquare size={48} className="mx-auto mb-4 opacity-30" />
      <p className="font-medium">No todos found</p>
      <p className="text-sm mt-1">
        {hasTodos
          ? "Try adjusting your search or filter criteria"
          : "Add your first todo to get started"}
      </p>
      {!hasTodos && (
        <Button variant="outline" className="mt-4" onClick={onCreateTodo}>
          <Plus size={16} className="mr-2" />
          Create a todo
        </Button>
      )}
    </div>
  );
};

export default EmptyTodoState;
