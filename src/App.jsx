// App.jsx
import React, { useMemo, useState } from "react";
import { Layout } from "antd";
import SummaryCard from "./components/SummaryCard";
import Filters from "./components/Filters";
import ReconciliationTable from "./components/ReconciliationTable";
import { reconcile } from "./utils/reconcile";
import { bankSettlements, platformTransactions } from "./data/mockData";


const { Header, Content } = Layout;

export default function App() {
  const data = useMemo(
    () => reconcile(platformTransactions, bankSettlements),
    []
  );

  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const filteredData =
    selectedStatus === "ALL"
      ? data
      : data.filter((d) => d.status === selectedStatus);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ color: "#fff", fontSize: 18 }}>
        Pratyush's Reconciliation Dashboard
      </Header>

      <Content style={{ padding: 20 }}>
        <SummaryCard data={filteredData} />
        <Filters value={selectedStatus} onChange={(v) => setSelectedStatus(v)} />
        <ReconciliationTable data={filteredData} />
      </Content>
    </Layout>
  );
}