function AnalyticsCards({ analytics }) {

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginTop: "20px"
      }}
    >
      <div style={cardStyle}>
        <h3>Total Bills</h3>
        <h2>{analytics.total_bills}</h2>
      </div>

      <div style={cardStyle}>
        <h3>Average Units</h3>
        <h2>{analytics.average_units}</h2>
      </div>

      <div style={cardStyle}>
        <h3>Average Bill</h3>
        <h2>₹{analytics.average_bill}</h2>
      </div>

      <div style={cardStyle}>
        <h3>Highest Bill</h3>
        <h2>₹{analytics.highest_bill}</h2>
      </div>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

export default AnalyticsCards;