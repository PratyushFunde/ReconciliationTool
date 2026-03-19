import React from "react";
import { Card, Row, Col } from "antd";

const SummaryCard = ({ data }) => {
  const totalPlatform = data.reduce((sum, d) => sum + d.amount, 0);

  const matched = data.filter((d) => d.status === "MATCHED").length;
  const mismatched = data.length - matched;

  return (
    <Row gutter={16} style={{ marginBottom: 20 }}>
      <Col span={8}>
        <Card title="Total Transactions">{data.length}</Card>
      </Col>
      <Col span={8}>
        <Card title="Matched">{matched}</Card>
      </Col>
      <Col span={8}>
        <Card title="Issues">{mismatched}</Card>
      </Col>
    </Row>
  );
};

export default SummaryCard;
