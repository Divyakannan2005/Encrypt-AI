from bill_parser import extract_bill_data

data = extract_bill_data(
    "uploads/electricity_bill_N.pdf"
)

print(data)