function LandingPage({ setPage }) {
  return (
    <div style={{
      height: "100vh",
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      color: "white",
      flexDirection: "column"
    }}>

      <h1 style={{ fontSize: "50px" }}>⚡ EnerCrypt AI</h1>

      <p style={{ fontSize: "18px" }}>
        Smart Energy Prediction & Bill Analytics System
      </p>

      <button
        onClick={() => setPage("upload")}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#00c6ff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Get Started
      </button>

    </div>
  );
}

export default LandingPage;