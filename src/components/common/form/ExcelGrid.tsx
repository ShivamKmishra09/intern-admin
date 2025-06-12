import { ExcelGridProps, MatrixCell } from "@/constraints/types/form-types";
import React, { useState, useEffect } from "react";

const ExcelGrid: React.FC<ExcelGridProps> = ({
  headers,
  firstColumn,
  className = "",
  onChange,
  initialMatrix = [],
}) => {
  const [matrix, setMatrix] = useState<MatrixCell[][]>(() => {
    if (initialMatrix.length > 0) return initialMatrix;

    return (
      firstColumn?.map((row) =>
        headers.map((col) => ({
          value: "",
          rowId: row.identifier,
          colId: col.identifier,
        }))
      ) || []
    );
  });

  useEffect(() => {
    onChange?.(matrix);
  }, [matrix, onChange]);

  const handleCellChange = (
    rowIndex: number,
    colIndex: number,
    value: string
  ) => {
    const newMatrix = matrix.map((row, rIndex) =>
      row.map((cell, cIndex) =>
        rIndex === rowIndex && cIndex === colIndex ? { ...cell, value } : cell
      )
    );
    setMatrix(newMatrix);
  };

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            {firstColumn && (
              <th className="border border-gray-300 p-2 bg-gray-100" />
            )}
            {headers.map((header) => (
              <th
                key={header.identifier}
                className="border border-gray-300 p-2 font-semibold text-left bg-gray-50"
                style={{
                  backgroundColor: header.backgroundColor || "#f9fafb",
                  borderColor: header.borderColor || "#e5e7eb",
                  color: header.color || "#000",
                }}
              >
                {header.value}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {firstColumn?.map((cell, rowIndex) => (
            <tr key={cell.identifier}>
              <td
                className="border border-gray-300 p-2 font-semibold bg-gray-50"
                style={{
                  backgroundColor: cell.backgroundColor || "#f9fafb",
                  borderColor: cell.borderColor || "#e5e7eb",
                }}
              >
                {cell.value}
              </td>
              {headers.map((header, colIndex) => (
                <td
                  key={`${cell.identifier}-${header.identifier}`}
                  className="border border-gray-300 p-2"
                >
                  <input
                    type="text"
                    value={matrix[rowIndex]?.[colIndex]?.value || ""}
                    onChange={(e) =>
                      handleCellChange(rowIndex, colIndex, e.target.value)
                    }
                    className="w-full h-full outline-none bg-transparent"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExcelGrid;
