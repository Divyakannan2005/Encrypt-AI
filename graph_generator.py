import sqlite3
import pandas as pd
import matplotlib.pyplot as plt

conn = sqlite3.connect("energy.db")

df = pd.read_sql_query(
    "SELECT * FROM bill_records",
    conn
)

conn.close()

plt.figure(figsize=(8,5))

plt.plot(
    df.index,
    df["units"],
    marker="o"
)

plt.title("Electricity Units Usage")

plt.xlabel("Bills Uploaded")

plt.ylabel("Units")

plt.grid(True)

plt.savefig("units_graph.png")

print("Graph Generated")