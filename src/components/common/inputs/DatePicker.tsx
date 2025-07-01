"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  label?: string;
  placeholder?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  date,
  setDate,
  label,
  placeholder,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="date" className="text-xs text-gray-400">
        {label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="justify-between font-normal border-gray-200 text-xs text-gray-400"
          >
            {date ? date.toLocaleDateString() : placeholder}
            <ChevronDownIcon className="text-gray-400" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto overflow-hidden p-0 border-none"
          align="start"
        >
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            defaultMonth={date ? new Date(date) : new Date()}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="border-gray-300"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
export default DatePicker;
