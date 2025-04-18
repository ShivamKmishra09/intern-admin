/* eslint-disable react/react-in-jsx-scope */

export const InvoiceHeader = [
  { id: "invoiceId", label: "Invoice id" },
  { id: "date", label: "Date" },
  { id: "amount", label: "Amount" },
  {
    id: "status",
    label: "Status",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render: (_value: any, data: any) => (
      <div
        className={`w-16 h-6 text-center rounded-full text-xs font-medium flex items-center justify-center
        ${data.status === "Paid" ? "bg-green-100 text-green-700" : ""}
        ${data.status === "Pending" ? "bg-yellow-100 text-yellow-700" : ""}
      `}
      >
        {data.status}
      </div>
    ),
  },
];
