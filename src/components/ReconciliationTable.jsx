import React from 'react'
import { Table, Tag } from "antd";

// const statusColors = {
//   MATCHED: "green",
//   MISSING_IN_BANK: "red",
//   DUPLICATE: "orange",
//   AMOUNT_MISMATCH: "volcano"
// };

const statusColors = {
  MATCHED: "green",
  ROUNDING_DIFFERENCE: "gold",
  AMOUNT_MISMATCH: "volcano",
  PARTIAL_SETTLEMENT: "cyan",
  PARTIAL_MISMATCH: "red",
  MISSING_IN_BANK: "red",
  EXTRA_IN_BANK: "purple",
  DUPLICATE: "orange",
  PENDING_SETTLEMENT: "blue",
  SETTLED_NEXT_MONTH: "geekblue",
  INVALID_REFUND: "magenta",
  BANK_FEE: "default"
};

const ReconciliationTable = ({data}) => {
//    const columns = [
//     {
//       title: "Transaction ID",
//       dataIndex: "id"
//     },
//     {
//       title: "Amount",
//       dataIndex: "amount"
//     },
//     {
//       title: "Type",
//       dataIndex: "type"
//     },
//     {
//       title: "Date",
//       dataIndex: "createdAt"
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       render: (status) => (
//         <Tag color={statusColors[status]}>
//           {status}
//         </Tag>
//       )
//     }
//   ];

const columns = [
  {
    title: "Transaction ID",
    dataIndex: "id"
  },
  {
    title: "Platform Amount",
    dataIndex: "platformAmount",
    render: (val) => val ?? "-"
  },
  {
    title: "Bank Amount",
    dataIndex: "bankAmount",
    render: (val) => val ?? "-"
  },
  {
    title: "Difference",
    dataIndex: "difference",
    render: (val) => {
      if (val === null) return "-";

      const color = val === 0 ? "green" : "red";
      return <span style={{ color }}>{val}</span>;
    }
  },
  {
    title: "Type",
    dataIndex: "type"
  },
  {
    title: "Date",
    dataIndex: "createdAt"
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status) => (
      <Tag color={statusColors[status] || "default"}>
        {status}
      </Tag>
    )
  }
];
  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 8 }}
    />
  );
}

export default ReconciliationTable
