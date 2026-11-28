import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function BillChart({ data }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>📊 Bill Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="bill_no" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="bill_amount" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BillChart;