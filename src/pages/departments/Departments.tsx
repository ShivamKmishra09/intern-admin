import { CustomTable } from "@/components/tables/Tables";
import React, { useState } from "react";

import {
  Button,
  CustomRefreshCcw,
  Input,
  Typography,
} from "@trumio/trumio-design-system";
import { tableData } from "./mockData";
import { TableHeaders } from "./components/TableHeaders";

const Departments = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleBarchartClick = () => {
    console.log("barchart");
  };
  const handleDeleteClick = () => {
    console.log("handleDeleteClick");
  };
  const handleEditClick = () => {
    console.log("handleeditClick");
  };
  const handleInfoClick = () => {
    console.log("handleInfoClick");
  };
  const handlePageChange = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="flex justify-between">
          <Typography size="26" variant="semibold">
            Departments
          </Typography>

          <div className="flex items-center gap-2">
            <div className="size-11 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
              <CustomRefreshCcw color="#000000" height={16} />
            </div>
            <Button variant="primary" className="bg-[#4294D1]">
              Add a Department
            </Button>
          </div>
        </div>

        <Input
          type="search"
          placeholder="Search departments..."
          labelClassName="font-medium"
          className="w-1/2 h-10 placeholder:text-sm placeholder:text-gray-400 bg-white border-gray-300 focus:border-[#4294D1] focus:border-2"
        />

        <div className="rounded-xl bg-white flex flex-col p-8 border border-gray-200">
          <CustomTable
            tableFor="products"
            columns={TableHeaders}
            data={tableData}
            actions={{
              bar: handleBarchartClick,
              edit: handleEditClick,
              delete: handleDeleteClick,
              info: handleInfoClick,
            }}
            page={page}
            rowsPerPage={rowsPerPage}
            totalCount={4}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            alignPosition="center"
          />
        </div>
      </div>
    </>
  );
};

export default Departments;
