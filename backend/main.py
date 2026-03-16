from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/analyze-url")
def analyze_url():

    score = random.randint(20,95)

    if score > 60:
        return {
            "result":"Fraud Detected",
            "risk":score,
            "reason":"Phishing domain pattern detected"
        }

    return {
        "result":"Safe",
        "risk":score,
        "reason":"Domain appears legitimate"
    }


@app.get("/analyze-sms")
def analyze_sms():

    score = random.randint(10,90)

    if score > 55:
        return {
            "result":"Fraud Detected",
            "risk":score,
            "reason":"Suspicious banking keywords detected"
        }

    return {
        "result":"Safe",
        "risk":score,
        "reason":"Message appears normal"
    }


@app.get("/analyze-transaction")
def analyze_transaction():

    score = random.randint(20,95)

    if score > 65:
        return {
            "result":"Fraud Detected",
            "risk":score,
            "reason":"Unusual transaction behavior"
        }

    return {
        "result":"Safe",
        "risk":score,
        "reason":"Transaction behavior normal"
    }