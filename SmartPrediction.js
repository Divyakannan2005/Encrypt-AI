import React from "react";
import "./SmartPrediction.css";

function SmartPrediction({ currentBill, predictedBill }) {

  const difference = predictedBill - currentBill;

  let risk = "Low";

  if (difference > 300) {
    risk = "High";
  } else if (difference > 100) {
    risk = "Medium";
  }

  return (
    <div className="prediction-card">

      <h2>🔮 Smart Prediction</h2>

      <div className="prediction-item">
        <span>previous Bill Amount </span>
        <strong>₹{currentBill}</strong>
      </div>

      <div className="prediction-item">
        <span> FutureP redicted Bill</span>
        <strong>₹{predictedBill}</strong>
      </div>

      <div className="prediction-item">
        <span>Change</span>
        <strong>
          {difference >= 0
            ? `+₹${difference.toFixed(2)}`
            : `-₹${Math.abs(difference).toFixed(2)}`}
        </strong>
      </div>

      <div className="prediction-item">
        <span>Risk</span>
        <strong>{risk}</strong>
      </div>

    </div>
  );
}

export default SmartPrediction;