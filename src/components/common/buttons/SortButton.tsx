import React, { useState, useRef, useEffect } from "react";
import { ArrowDown, ArrowUp } from "react-feather";
import TextButton from "./TextButton";

export type SortField = "default" | "members" | "avg" | "min" | "max";
export type SortOrder = "asc" | "desc";

interface SortOption {
  field: SortField;
  label: string;
}

interface SortButtonProps {
  currentField: SortField;
  currentOrder: SortOrder;
  onSort: (field: SortField) => void;
  className?: string;
  options?: SortOption[];
}

const SortButton: React.FC<SortButtonProps> = ({
  currentField,
  currentOrder,
  onSort,
  className = "",
  options = [
    { field: "default", label: "Default" },
    { field: "members", label: "Members Count" },
    { field: "avg", label: "Average Score" },
    { field: "min", label: "Minimum Score" },
    { field: "max", label: "Maximum Score" },
  ],
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getCurrentLabel = () => {
    return (
      options.find((opt) => opt.field === currentField)?.label || "Sort by"
    );
  };

  const getSortIcon = () => {
    return currentOrder === "asc" ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSort = (field: SortField) => {
    onSort(field);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <TextButton
        text={`${getCurrentLabel()}`}
        icon={getSortIcon()}
        iconPosition="right"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2"
      />
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white z-50 border-grey-border">
          <div className="py-1" role="menu" aria-orientation="vertical">
            {options.map((option) => (
              <button
                key={option.field}
                onClick={() => handleSort(option.field)}
                className={`
                                    w-full text-left px-4 py-2 text-sm
                                    ${option.field === currentField ? "bg-primary/10 text-primary" : "text-gray-700 hover:bg-gray-100"}
                                    flex items-center justify-between
                                `}
                role="menuitem"
              >
                <span>{option.label}</span>
                {option.field === currentField && (
                  <span className="text-primary">
                    {currentOrder === "asc" ? (
                      <ArrowDown size={14} />
                    ) : (
                      <ArrowUp size={14} />
                    )}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortButton;
