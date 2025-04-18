/* eslint-disable @typescript-eslint/no-explicit-any */

// import EditIcon from '@mui/icons-material/Edit';

import {
  Checkbox,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import React from "react";
import { Column, TableProps } from "./types";
import {
  CustomPencilEdit,
  CustomInfo,
  CustomVerticalBarChart,
  CustomTrash,
} from "@trumio/trumio-design-system";

// import viewIcon from "/assets/view-icon.png";
// import editIcon from "/assets/edit-icon.png";

export const CustomTable: React.FC<TableProps> = ({
  columns,
  data,
  onRowClick,
  showPagination = true,
  rowsPerPage = 10,
  page = 0,
  totalCount = 0,
  onPageChange,
  onRowsPerPageChange,
  showCheckbox = false,
  selectedRows = [],
  onSelectRow,
  actions,
  alignPosition,
}) => {
  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onSelectRow) {
      if (event.target.checked) {
        const newSelected = data.map((row) => row.id);
        onSelectRow(newSelected);
      } else {
        onSelectRow([]);
      }
    }
  };

  const handleCheckboxClick = (event: React.MouseEvent, id: string) => {
    event.stopPropagation();
    if (onSelectRow) {
      const selectedIndex = selectedRows.indexOf(id);
      let newSelected: string[] = [];

      if (selectedIndex === -1) {
        newSelected = newSelected.concat(selectedRows, id);
      } else if (selectedIndex === 0) {
        newSelected = newSelected.concat(selectedRows.slice(1));
      } else if (selectedIndex === selectedRows.length - 1) {
        newSelected = newSelected.concat(selectedRows.slice(0, -1));
      } else if (selectedIndex > 0) {
        newSelected = newSelected.concat(
          selectedRows.slice(0, selectedIndex),
          selectedRows.slice(selectedIndex + 1)
        );
      }

      onSelectRow(newSelected);
    }
  };

  const getNestedValue = (obj: Record<string, any>, path: string): any => {
    const val = path.split(".").reduce((acc, key) => acc && acc[key], obj);
    return val;
  };

  return (
    <div className="bg-white border-solid border-[#E2E2E2] rounded-xl border">
      <TableContainer>
        <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
          <TableHead>
            <TableRow
              sx={{
                cursor: "pointer",
                // backgroundColor: "#f7fafc",
                // borderTopLeftRadius: "12px",
                // borderBottomLeftRadius: "12px",
              }}
            >
              {showCheckbox && (
                <TableCell
                  padding="checkbox"
                  sx={{
                    borderTopLeftRadius: "12px",
                    backgroundColor: "#f5f5f5",
                  }}
                >
                  <Checkbox
                    color="primary"
                    indeterminate={
                      selectedRows.length > 0 &&
                      selectedRows.length < data.length
                    }
                    checked={
                      data.length > 0 && selectedRows.length === data.length
                    }
                    onChange={handleSelectAllClick}
                  />
                </TableCell>
              )}
              {columns.map((column: Column) => (
                <TableCell
                  key={column.id}
                  // align={column.id === "actions" ? "center" : }
                  align={alignPosition}
                  className="text-sm font-bold text-[#9A7B35] text-center"
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row: any, index: number) => {
              const isSelected = selectedRows.indexOf(row.id) !== -1;

              return (
                <TableRow
                  // hover
                  onClick={() => onRowClick && onRowClick(row)}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={-1}
                  key={row.id || index}
                  selected={isSelected}
                  sx={{
                    cursor: "pointer",
                    "&:hover": {
                      backgroundColor: "#F3F4F6",
                    },
                  }}
                >
                  {showCheckbox && (
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isSelected}
                        onClick={(event) => handleCheckboxClick(event, row.id)}
                      />
                    </TableCell>
                  )}
                  {columns.map((column: Column, columnIndex: number) => (
                    <TableCell
                      align={alignPosition}
                      key={`${row.id || index}-${column.id}-${columnIndex}`}
                      className="text-xs font-semibold text-center text-gray-400"
                      sx={{
                        color: "#99a1af",
                      }}
                    >
                      {column.id === "actions" ? (
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          {actions?.bar && (
                            <IconButton
                              onClick={(e) => {
                                e.stopPropagation();
                                actions.bar!(row);
                              }}
                            >
                              <CustomVerticalBarChart width={15} height={15} />
                            </IconButton>
                          )}
                          {actions?.edit && (
                            <IconButton
                              onClick={(e) => {
                                e.stopPropagation();
                                actions.edit!(row);
                              }}
                            >
                              <CustomPencilEdit width={15} height={15} />
                            </IconButton>
                          )}

                          {actions?.delete && (
                            <IconButton
                              onClick={(e) => {
                                e.stopPropagation();
                                actions.delete!(row);
                              }}
                            >
                              <CustomTrash width={15} height={15} />
                            </IconButton>
                          )}
                          {actions?.info && (
                            <IconButton
                              onClick={(e) => {
                                e.stopPropagation();
                                actions.delete!(row);
                              }}
                            >
                              <CustomInfo width={15} height={15} />
                            </IconButton>
                          )}
                        </div>
                      ) : column.render ? (
                        column.render(getNestedValue(row, column.id), row)
                      ) : (
                        getNestedValue(row, column.id)
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {showPagination && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={totalCount}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={onPageChange!}
          onRowsPerPageChange={onRowsPerPageChange}
          sx={{
            color: "#000",
          }}
        />
      )}
    </div>
  );
};
