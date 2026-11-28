import { useState } from "react";
import axios from "axios";

function PredictionBox() {

  const [units, setUnits] = useState("");
  const [result, setResult] = useState(null);

  const predictBill = async () => {
    try {
      const res = await axios.post("http://localhost:5000/predict", {
        units: Number(units)
      });

      setResult(res.data.predicted_bill);

    } catch (err) {
      console.log(err);
      alert("Prediction failed");
    }
  };

  return (
    <div style={{
      marginTop: "30px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px"
    }}>

      <h2>🔮 Bill Prediction</h2>

      <input
        type="number"
        placeholder="Enter units"
        value={units}
        onChange={(e) => setUnits(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={predictBill}>
        Predict
      </button>

      {result && (
        <h3 style={{ marginTop: "10px" }}>
          Predicted Bill: ₹{result}
        </h3>
      )}

    </div>
  );
}

export default PredictionBox;