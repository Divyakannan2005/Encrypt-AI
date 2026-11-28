import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function UnitsChart({ data }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>⚡ Units Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="bill_no" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="units" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default UnitsChart;
