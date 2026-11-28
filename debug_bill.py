from bill_parser import extract_bill_data

data = extract_bill_data("uploads/electricity_bill_V.pdf")

print("\n===== PARSER OUTPUT =====\n")

print(data)

print("\n===== HISTORY =====\n")

for row in data["history"]:
    print(row)