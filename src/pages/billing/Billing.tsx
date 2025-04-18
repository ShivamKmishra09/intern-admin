import { CustomTable } from "@/components/tables/Tables";
import {
  CustomCalendar,
  CustomDollarSign,
  CustomPiechart,
  Typography,
} from "@trumio/trumio-design-system";
import React, { useState } from "react";
import { invoiceData } from "./mockdata";
import { InvoiceHeader } from "./components/InvoiceHeader";

const Billing = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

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
    <div className="flex flex-col gap-5">
      <Typography size="26" variant="semibold">
        Billing and EPU Purchase
      </Typography>

      <div className="rounded-xl bg-white flex flex-col p-8 border border-gray-200">
        <Typography size="24" variant="semibold">
          Plan Details
        </Typography>
        <Typography size="14" className="text-gray-500 font-medium">
          Current plan and EPU information
        </Typography>
        <div className="flex items-start justify-between my-6">
          <div className="flex items-start gap-3">
            <div className="size-12 flex items-center justify-center bg-[#F6FCFF] rounded-full ">
              <CustomDollarSign color="#4294D1" />
            </div>
            <div>
              <Typography size="12" className="text-gray-500 font-medium">
                Plan
              </Typography>
              <Typography size="20" variant="semibold">
                Enterprice Plan
              </Typography>
              <Typography size="12" className="text-gray-500 font-medium">
                $100 per EPU
              </Typography>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="size-12 flex items-center justify-center bg-[#F6FCFF] rounded-full ">
              <CustomCalendar color="#4294D1" />
            </div>
            <div>
              <Typography size="12" className="text-gray-500 font-medium">
                Renewable Date
              </Typography>
              <Typography size="20" variant="semibold">
                December 22 March, 2025
              </Typography>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="size-12 flex items-center justify-center bg-[#F6FCFF] rounded-full">
              <CustomPiechart color="#4294D1" />
            </div>
            <div>
              <Typography size="12" className="text-gray-500 font-medium">
                EPU Usage
              </Typography>
              <Typography size="20" variant="semibold">
                350 EPUs Remaining
              </Typography>
              <Typography size="12" className="text-gray-500 font-medium">
                650 used of 1000 total
              </Typography>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white flex flex-col p-8 border border-gray-200">
        <div className="flex items-start justify-center flex-col mb-4 ">
          <Typography variant="semibold" size="24">
            Invoice History
          </Typography>
          <Typography size="14" className="text-gray-500 font-medium">
            Record of all billing transactions
          </Typography>
        </div>

        <CustomTable
          tableFor="products"
          columns={InvoiceHeader}
          data={invoiceData}
          // actions={{
          //   bar: handleBarchartClick,
          //   edit: handleEditClick,
          //   delete: handleDeleteClick,
          //   info: handleInfoClick,
          // }}
          page={page}
          rowsPerPage={rowsPerPage}
          totalCount={4}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          alignPosition="left"
        />
      </div>
    </div>
  );
};

export default Billing;
