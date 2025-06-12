export interface CellProps {
  value: string;
  identifier: string;
  backgroundColor?: string;
  borderColor?: string;
  color?: string;
}

export interface MatrixCell {
  value: string;
  rowId: string;
  colId: string;
}

export interface ExcelGridProps {
  headers: CellProps[];
  firstColumn?: CellProps[];
  className?: string;
  onChange?: (matrix: MatrixCell[][]) => void;
  initialMatrix?: MatrixCell[][];
}
