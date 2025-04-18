/* eslint-disable @typescript-eslint/no-explicit-any */
interface Product {
  id: number;
  name: string;
  type: string;
  grape: string;
  size: string;
  price: string;
  image: string;
}

interface ProductTableProps {
  data: Product[];
  page: number;
  rowsPerPage: number;
  handleChangePage: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => void;
  handleChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

interface Column {
  id: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => any;
}

interface TableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
  showPagination?: boolean;
  rowsPerPage?: number;
  page?: number;
  totalCount?: number;
  onPageChange?: (event: unknown, newPage: number) => void;
  onRowsPerPageChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  showCheckbox?: boolean;
  selectedRows?: string[];
  onSelectRow?: (selectedIds: string[]) => void;
  actions?: {
    edit?: (row: any) => void;
    delete?: (row: any) => void;
    bar?: (row: any) => void;
    info?: (row: any) => void;
  };
  tableFor: string;
  alignPosition?: "left" | "right" | "center";
}

export type { Column, Product, ProductTableProps, TableProps };
