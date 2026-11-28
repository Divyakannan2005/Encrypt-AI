import pdfplumber
import re


def extract_bill_data(pdf_path):

    text = ""

    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:

            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

    # -----------------------
    # Consumer Name
    # -----------------------

    consumer_name = None

    match = re.search(
        r'CONSUMER NAME:([A-Z.\s]+?)\s+CONSUMER NUMBER',
        text
    )

    if match:
        consumer_name = match.group(1).strip()

    # -----------------------
    # Consumer Number
    # -----------------------

    consumer_number = None

    match = re.search(
        r'CONSUMER NUMBER:\s*(\d+)',
        text
    )

    if match:
        consumer_number = match.group(1)

    # -----------------------
    # Meter Number
    # -----------------------

    meter_number = None

    match = re.search(
        r'METER NUMBER\s+(\d+)',
        text
    )

    if match:
        meter_number = match.group(1)

    # -----------------------
    # Historical Records
    # -----------------------

    history = []

    pattern = re.compile(
        r'(\d{2}/\d{2}/\d{4})'      # reading date
        r'\s*'
        r'(\d{2}/\d{2}/\d{4})'      # entry date
        r'\s*NORMAL\s*'
        r'(\d+)'                    # meter reading
        r'\s*'
        r'([\d.]+)'                 # power factor
        r'\s*'
        r'(\d+)'                    # units
        r'\s*'
        r'([\d.]+)'                 # bill amount
    )

    matches = pattern.findall(text)

    for row in matches:

        try:

            history.append({
                "reading_date": row[0],
                "units": int(row[4]),
                "bill_amount": float(row[5])
            })

        except:
            pass

    # -----------------------
    # Latest Record
    # -----------------------

    latest_record = None

    if history:
        latest_record = history[0]

    return {

        "consumer_name": consumer_name,
        "consumer_number": consumer_number,
        "meter_number": meter_number,

        "latest_units":
            latest_record["units"]
            if latest_record else None,

        "latest_bill":
            latest_record["bill_amount"]
            if latest_record else None,

        "history": history
    }