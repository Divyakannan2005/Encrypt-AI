import { useEffect, useState } from "react";
import { getAnalytics, getChartData } from "../services/api";

import AnalyticsCards from "../components/AnalyticsCards";
import BillChart from "../components/BillChart";
import UnitsChart from "../components/UnitsChart";
import AIInsights from "../components/AIInsights";
import PredictionBox from "../components/PredictionBox";
import SmartPrediction from "../components/SmartPrediction";

function Dashboard({ billData, prediction }) {

  const [page, setPage] = useState("home");
  const [analytics, setAnalytics] = useState(null);
  const [chartData, setChartData] = useState([]);

  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    const load = async () => {
      const a = await getAnalytics();
      const c = await getChartData();
      setAnalytics(a.data);
      setChartData(c.data);
    };
    load();
  }, []);

  /* ---------------- HISTORY LOAD ---------------- */
  const loadHistory = () => {
    setLoadingHistory(true);

    setTimeout(() => {
      const data = [
        { month: "Jan", bill: 1200, unit: 140, status: "Normal" },
        { month: "Feb", bill: 1500, unit: 160, status: "High" },
        { month: "Mar", bill: 1100, unit: 130, status: "Normal" },
        { month: "Apr", bill: 1800, unit: 200, status: "Very High" },
      ];
      setHistory(data);
      setLoadingHistory(false);
    }, 800);
  };

  useEffect(() => {
    if (page === "history") loadHistory();
  }, [page]);

  /* ---------------- DOWNLOAD REPORT ---------------- */
  const downloadReport = () => {
    const report = {
      consumer: billData,
      history: history,
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "EnerCrypt_Bill_Report.json";
    a.click();
  };

  return (
    <div style={styles.layout}>

      {/* TOP BAR */}
      <div style={styles.topbar}>
        <div style={styles.brand}>⚡ EnerCrypt AI</div>

        <input placeholder="Search bills, analytics..." style={styles.search} />

        <div style={styles.live}>● LIVE</div>
      </div>

      <div style={styles.body}>

        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <button onClick={() => setPage("home")} style={nav(page==="home")}>🏠 Home</button>
          <button onClick={() => setPage("predict")} style={nav(page==="predict")}>📊 Bill Prediction</button>
          <button onClick={() => setPage("history")} style={nav(page==="history")}>📜 History Bills</button>
        </div>

        {/* CONTENT */}
        <div style={styles.content}>

          {/* ---------------- HOME ---------------- */}
          {page === "home" && (
            <>
              <div style={styles.hero}>
                <h2>EnerCrypt AI Dashboard</h2>
                <p>Smart Energy Monitoring & Prediction System</p>
              </div>

              {/* ENHANCED CONSUMER CARD */}
              <div style={styles.consumerCard}>
                <h3>👤 Consumer Profile</h3>

                <div style={styles.consumerGrid}>
                  <div><b>Name:</b> {billData?.consumer_name}</div>
                  <div><b>Meter:</b> {billData?.meter_number}</div>
                  <div><b>Latest Bill:</b> ₹{billData?.latest_bill}</div>
                  <div><b>Status:</b> Active</div>
                </div>
              </div>

              {analytics && <AnalyticsCards analytics={analytics} />}

              {/* STACKED CHARTS (FIXED) */}
              <div style={styles.stack}>

                <div style={styles.card}>
                  <h3>📊 Bill Chart</h3>
                  <BillChart data={chartData} />
                </div>

                <div style={styles.card}>
                  <h3>⚡ Unit Chart</h3>
                  <UnitsChart data={chartData} />
                </div>

                <div style={styles.card}>
                  <h3>🤖 AI Insights</h3>
                  <AIInsights billData={billData} chartData={chartData} />
                </div>

              </div>
            </>
          )}

          {/* ---------------- PREDICTION ---------------- */}
          {page === "predict" && (
            <div style={styles.card}>
              <h2>📊 Smart Bill Prediction</h2>
              <PredictionBox />
              <SmartPrediction
                currentBill={billData?.latest_bill || 0}
                predictedBill={prediction?.predicted_bill || 0}
              />
            </div>
          )}

          {/* ---------------- HISTORY ---------------- */}
          {page === "history" && (
            <div style={styles.card}>

              <div style={styles.historyHeader}>
                <h2>📜 Consumer Bill Report</h2>

                <button onClick={downloadReport} style={styles.downloadBtn}>
                  ⬇ Download Report
                </button>
              </div>

              {loadingHistory ? (
                <p>Loading report...</p>
              ) : (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Bill (₹)</th>
                      <th>Units</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map((h, i) => (
                      <tr key={i}>
                        <td>{h.month}</td>
                        <td>{h.bill}</td>
                        <td>{h.unit}</td>
                        <td style={{ color: h.status === "High" ? "orange" : "lime" }}>
                          {h.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {

  layout: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#0b1220",
    color: "white",
    fontFamily: "Arial"
  },

  topbar: {
    height: "60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    background: "#111827"
  },

  brand: { fontWeight: "bold" },

  search: {
    width: "40%",
    padding: "8px",
    borderRadius: "8px"
  },

  live: { color: "lime" },

  body: {
    display: "flex",
    height: "100%"
  },

  sidebar: {
    width: "220px",
    background: "#0f172a",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  content: {
    flex: 1,
    padding: "20px",
    overflowY: "auto"
  },

  hero: {
    padding: "20px",
    background: "linear-gradient(135deg,#1e293b,#0f172a)",
    borderRadius: "12px",
    marginBottom: "15px"
  },

  consumerCard: {
    background: "rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "15px"
  },

  consumerGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginTop: "10px"
  },

  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  card: {
    background: "rgba(255,255,255,0.06)",
    padding: "15px",
    borderRadius: "12px"
  },

  historyHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  downloadBtn: {
    padding: "8px 12px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  table: {
    width: "100%",
    marginTop: "15px",
    borderCollapse: "collapse"
  }
};

const nav = (active) => ({
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  background: active ? "#00c6ff" : "#1e293b",
  color: "white",
  textAlign: "left"
});

export default Dashboard;