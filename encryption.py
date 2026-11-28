from cryptography.fernet import Fernet
import os

KEY_FILE = "secret.key"


def load_key():

    if not os.path.exists(KEY_FILE):

        key = Fernet.generate_key()

        with open(KEY_FILE, "wb") as f:
            f.write(key)

    with open(KEY_FILE, "rb") as f:
        return f.read()


KEY = load_key()

cipher = Fernet(KEY)


def encrypt_data(value):

    if value is None:
        return None

    return cipher.encrypt(
        str(value).encode()
    ).decode()


def decrypt_data(value):

    if value is None:
        return None

    return cipher.decrypt(
        value.encode()
    ).decode()