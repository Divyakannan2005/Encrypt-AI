function AIInsights({ billData, chartData }) {

  if (!chartData || chartData.length === 0) {
    return <p>No data for insights</p>;
  }

  const totalUnits = chartData.reduce((sum, item) => sum + item.units, 0);
  const avgUnits = totalUnits / chartData.length;

  const latest = chartData[chartData.length - 1];

  return (
    <div style={{
      marginTop: "30px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px"
    }}>

      <h2>🤖 AI Insights</h2>

      {/* Insight 1 */}
      {latest.units > avgUnits && (
        <p>⚠ High usage detected in latest bill</p>
      )}

      {/* Insight 2 */}
      <p>📊 Average Monthly Usage: {avgUnits.toFixed(2)} units</p>

      {/* Insight 3 */}
      {avgUnits > 250 && (
        <p>💡 Suggestion: Reduce AC usage to save electricity</p>
      )}

      {/* Insight 4 */}
      <p>🔥 Latest Bill Trend: {latest.bill_amount > avgUnits ? "Increasing" : "Stable"}</p>

    </div>
  );
}

export default AIInsights;