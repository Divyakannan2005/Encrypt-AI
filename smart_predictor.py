from sklearn.linear_model import LinearRegression
import numpy as np

def predict_next_bill(history):

    clean_data = []

    for row in history:

        units = row.get("units", 0)
        bill = row.get("bill_amount", 0)

        if units > 0 and bill > 0:
            clean_data.append((units, bill))

    if len(clean_data) < 2:
        return {
            "predicted_units": 0,
            "predicted_bill": 0
        }

    X = np.array(
        [x[0] for x in clean_data]
    ).reshape(-1, 1)

    y = np.array(
        [x[1] for x in clean_data]
    )

    model = LinearRegression()
    model.fit(X, y)

    avg_units = int(
        np.mean(
            [x[0] for x in clean_data]
        )
    )

    predicted_bill = model.predict(
        [[avg_units]]
    )[0]

    return {
        "predicted_units": avg_units,
        "predicted_bill": round(
            float(predicted_bill), 2
        )
    }