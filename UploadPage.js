import { useState } from "react";
import { uploadBill } from "../services/api";

function UploadPage({ setBillData, setPrediction, setPage }) {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {

    if (!file) {
      alert("Please select a PDF");
      return;
    }

    try {
      setLoading(true);

      const response = await uploadBill(file);

      setBillData(response.data.bill_details);
      setPrediction(response.data.prediction);
      setPage("dashboard");

    } catch (error) {
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        <div style={styles.icon}>⚡</div>

        <h1 style={styles.title}>EnerCrypt AI</h1>

        <p style={styles.subtitle}>
          Upload your Electricity Bill (PDF)
        </p>

        <label style={styles.uploadBox}>
          📁 Click or Select PDF File
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: "none" }}
          />
        </label>

        {file && (
          <p style={styles.fileName}>
            Selected File: {file.name}
          </p>
        )}

        <button
          onClick={handleUpload}
          style={styles.button}
        >
          {loading ? "Uploading..." : "Analyze Bill 🚀"}
        </button>

      </div>

    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {

  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #1e3c72, #2a5298)"
  },

  card: {
    width: "380px",
    padding: "40px",
    borderRadius: "18px",
    textAlign: "center",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
  },

  icon: {
    fontSize: "40px",
    marginBottom: "10px"
  },

  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "white",
    marginBottom: "5px"
  },

  subtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.85)",
    marginBottom: "20px"
  },

  uploadBox: {
    display: "block",
    padding: "15px",
    border: "2px dashed rgba(255,255,255,0.6)",
    borderRadius: "12px",
    cursor: "pointer",
    color: "white",
    background: "rgba(255,255,255,0.08)",
    marginBottom: "15px"
  },

  fileName: {
    fontSize: "12px",
    color: "#fff",
    marginBottom: "10px",
    opacity: 0.8
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
};

export default UploadPage;