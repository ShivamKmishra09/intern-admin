import { InputCellType } from "../enums/core-enums";

export interface CellProps {
  value: string;
  identifier: string;
  backgroundColor?: string;
  borderColor?: string;
  color?: string;
  inputConfig?: {
    type: InputCellType;
    min?: number;
    max?: number;
    placeholder?: string;
    options?: Option_2[];
    isMultiSelect?: boolean;
  };
}

export interface MatrixCell {
  value: string | number | string[];
  rowId: string;
  colId: string;
}

export interface ExcelGridProps {
  firstColumn: CellProps[];
  headers: CellProps[];
  onChange?: (matrix: MatrixCell[][]) => void;
  matrix: MatrixCell[][];
  className?: string;
  inputConfig?: boolean;
}

// type InputType = 'string' | 'number' | 'dropdown';
export type RowData = Record<string, string | number | string[] | number[]>;

// Example Option_2 type (if not already defined)
export interface Option_2 {
  label: string;
  value: string;
}
