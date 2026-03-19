import React from 'react'
import { Select } from "antd";

const Filters = ({ value, onChange }) => {
  return (
    <div style={{ marginBottom: 16 }}>
      <Select
        placeholder="Filter by status"
        value={value}
        style={{ width: 250 }}
        onChange={onChange}
        options={[
          { value: "ALL", label: "All" },
          { value: "MATCHED", label: "Matched" },
          { value: "MISSING_IN_BANK", label: "Missing in Bank" },
          { value: "DUPLICATE", label: "Duplicate" },
          { value: "AMOUNT_MISMATCH", label: "Amount Mismatch" }
        ]}
      />
    </div>
  )
}

export default Filters
