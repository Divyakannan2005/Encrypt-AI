from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os
import numpy as np
from sklearn.linear_model import LinearRegression
from werkzeug.utils import secure_filename
from bill_parser import extract_bill_data
import pandas as pd
from encryption import (
    encrypt_data,
    decrypt_data
)
from smart_predictor import predict_next_bill

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

print("Flask Starting...")

# =========================
# DATABASE CONFIGURATION
# =========================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "energy.db")

# =========================
# INIT DATABASE
# =========================

def init_db():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS energy_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            month TEXT,
            units INTEGER,
            bill INTEGER
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bill_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            consumer_name TEXT,
            consumer_number TEXT,
            meter_number TEXT,
            units REAL,
            bill_amount REAL,
            due_date TEXT,
            upload_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()

# =========================
# SAMPLE DATA
# =========================

def insert_sample_data():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM energy_data")
    count = cursor.fetchone()[0]

    if count == 0:

        sample_data = [
            ("Jan", 120, 800),
            ("Feb", 150, 950),
            ("Mar", 180, 1100),
            ("Apr", 200, 1300)
        ]

        cursor.executemany(
            "INSERT INTO energy_data (month, units, bill) VALUES (?, ?, ?)",
            sample_data
        )

    conn.commit()
    conn.close()

# =========================
# TRAIN MODEL
# =========================

def train_model():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute(
        "SELECT units, bill_amount FROM bill_records WHERE units IS NOT NULL AND bill_amount IS NOT NULL"
    )

    data = cursor.fetchall()

    conn.close()

    if len(data) < 2:
        return None

    X = np.array(
        [row[0] for row in data]
    ).reshape(-1, 1)

    y = np.array(
        [row[1] for row in data]
    )

    model = LinearRegression()
    model.fit(X, y)

    return model

# =========================
# HOME ROUTE
# =========================

@app.route("/")
def home():

    return "EnerCrypt AI Backend Running"

# =========================
# VIEW SAMPLE DATA
# =========================

@app.route("/data")
def get_data():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM energy_data")

    rows = cursor.fetchall()

    conn.close()

    return jsonify(rows)

# =========================
# VIEW UPLOADED BILLS
# =========================

@app.route("/bills")
def get_bills():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
        consumer_name,
        consumer_number,
        meter_number,
        units,
        bill_amount,
        due_date,
        upload_time
        FROM bill_records
        ORDER BY id DESC
    """)

    rows = cursor.fetchall()

    conn.close()

    bills = []

    for row in rows:

        bills.append({
            "consumer_name": decrypt_data(row[0]),
            "consumer_number": decrypt_data(row[1]),
            "meter_number": decrypt_data(row[2]),
            "units": row[3],
            "bill_amount": row[4],
            "due_date": row[5],
            "upload_time": row[6]
        })

    return jsonify(bills)

# =========================
# BILL PREDICTION
# =========================

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    units = data.get("units")

    if units is None:
        return jsonify({
            "error": "Units not provided"
        }), 400

    model = train_model()

    if model is None:

        return jsonify({
            "error": "Upload at least 2 bills first"
        }), 400

    prediction = model.predict(
        np.array([[units]])
    )

    return jsonify({
        "units": units,
        "predicted_bill": round(
            float(prediction[0]), 2
        )
    })

# =========================
# BILL UPLOAD
# =========================

@app.route("/upload", methods=["POST"])
def upload_bill():

    if "file" not in request.files:
        return jsonify({
            "error": "No file uploaded"
        }), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({
            "error": "No file selected"
        }), 400

    filename = secure_filename(file.filename)

    filepath = os.path.join(
        app.config["UPLOAD_FOLDER"],
        filename
    )

    file.save(filepath)

    # =========================
    # Extract PDF Data
    # =========================

    bill_data = extract_bill_data(filepath)

    print("\n===== BILL DATA =====")
    print(bill_data)
    print("=====================\n")

    # =========================
    # Save to Database
    # =========================

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO bill_records(
            consumer_name,
            consumer_number,
            meter_number,
            units,
            bill_amount,
            due_date
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """,
    (
        encrypt_data(
            bill_data.get("consumer_name")
        ),

        encrypt_data(
            bill_data.get("consumer_number")
        ),

        encrypt_data(
            bill_data.get("meter_number")
        ),

        bill_data.get("latest_units"),

        bill_data.get("latest_bill"),

        None
    ))

    conn.commit()
    conn.close()

    # =========================
    # Smart Prediction
    # =========================

    prediction = predict_next_bill(
        bill_data.get("history", [])
    )

    print("\n===== PREDICTION =====")
    print(prediction)
    print("======================\n")

    # =========================
    # Return Response
    # =========================

    return jsonify({
        "message": "Bill uploaded successfully",
        "bill_details": bill_data,
        "prediction": prediction
    })
@app.route("/analytics")
def analytics():

    conn = sqlite3.connect(DB_PATH)

    df = pd.read_sql_query(
        "SELECT * FROM bill_records",
        conn
    )

    conn.close()

    if len(df) == 0:
        return jsonify({
            "message": "No bill data found"
        })

    return jsonify({
        "total_bills": len(df),
        "average_units": round(df["units"].mean(), 2),
        "average_bill": round(df["bill_amount"].mean(), 2),
        "highest_bill": float(df["bill_amount"].max()),
        "lowest_bill": float(df["bill_amount"].min())
    })
@app.route("/chart-data")
def chart_data():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id,
               units,
               bill_amount
        FROM bill_records
        ORDER BY id
    """)

    rows = cursor.fetchall()

    conn.close()

    data = []

    for row in rows:
        data.append({
            "bill_no": row[0],
            "units": row[1],
            "bill_amount": row[2]
        })

    return jsonify(data)
@app.route("/all-bills")
def all_bills():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM bill_records
        ORDER BY id DESC
    """)

    rows = cursor.fetchall()

    conn.close()

    return jsonify(rows) 
@app.route("/bad-bills")
def bad_bills():

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
    SELECT *
    FROM bill_records
    WHERE units IS NULL
       OR bill_amount IS NULL
    """)

    rows = cursor.fetchall()

    conn.close()

    return jsonify(rows) 

# =========================
# START SERVER
# =========================

if __name__ == "__main__":

    init_db()
    insert_sample_data()

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )