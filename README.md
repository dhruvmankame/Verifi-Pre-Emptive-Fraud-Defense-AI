<h1 align="center">
  <img src="https://img.shields.io/badge/VeriFi-Pre--Emptive%20Fraud%20Defense%20AI-00d4ff?style=for-the-badge&logo=shield&logoColor=white" alt="VeriFi" />
</h1>

<p align="center">
  <strong>AI-powered, real-time fraud detection dashboard for digital payments</strong><br/>
  URL Phishing · SMS Scam Detection · Transaction Behavior Analysis
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/FastAPI-Python-009688?style=flat-square&logo=fastapi" />
  <img src="https://img.shields.io/badge/Detection-Client--Side%20AI-00ff88?style=flat-square" />
  <img src="https://img.shields.io/badge/Theme-Cybersecurity%20Dark-0a0e1a?style=flat-square" />
</p>

---

## 📌 Overview

**VeriFi** is a cybersecurity-grade fraud detection dashboard designed to simulate the kind of pre-emptive threat intelligence used by banks and financial security operations centers (SOCs).

It detects three critical fraud vectors in real time:

| Module | What It Detects |
|---|---|
| 🔗 **URL Phishing Detection** | Malicious payment URLs using domain pattern analysis |
| 💬 **SMS Scam Detection** | Social engineering & smishing attacks via keyword NLP |
| 💳 **Transaction Behavior Analysis** | Anomalous payment patterns using heuristic AI thresholds |

All detection logic runs **entirely client-side** — no backend needed to use the dashboard.

---

## 🗂️ Project Structure

```
recursion-prototype/
│
├── frontend/                    # React 19 frontend (main dashboard)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js               # Core dashboard + all detection engines
│   │   ├── App.css              # Cybersecurity dark theme + animations
│   │   ├── index.css            # Global base styles
│   │   └── index.js             # React entry point
│   └── package.json
│
├── backend/                     # FastAPI backend (optional / legacy)
│   └── main.py                  # REST endpoints for analyze-url / sms / transaction
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed on your system:

| Tool | Version | Download |
|---|---|---|
| Node.js | ≥ 16 | [nodejs.org](https://nodejs.org) |
| npm | ≥ 8 | Bundled with Node.js |
| Python | ≥ 3.9 *(optional — backend only)* | [python.org](https://python.org) |

---

### ▶️ Start the Frontend (Required)

The frontend is fully self-contained. All fraud detection runs client-side — no backend needed.

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies (first time only)
npm install

# 3. Start the development server
npm start
```

The app will open automatically at **[http://localhost:3000](http://localhost:3000)**

---

### ⚙️ Start the Backend (Optional)

The backend is a legacy FastAPI server. The frontend no longer depends on it (it uses client-side detection), but it can be run separately for API testing or future integration.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a virtual environment (recommended)
python -m venv ../hack_env

# On Windows:
..\hack_env\Scripts\activate

# On macOS/Linux:
source ../hack_env/bin/activate

# 3. Install dependencies
pip install fastapi uvicorn

# 4. Start the server
uvicorn main:app --reload --port 8000
```

Backend API will be available at **[http://localhost:8000](http://localhost:8000)**

| Endpoint | Description |
|---|---|
| `GET /analyze-url` | Returns a random-score URL phishing result |
| `GET /analyze-sms` | Returns a random-score SMS scam result |
| `GET /analyze-transaction` | Returns a random-score transaction result |

---

## 🧠 How It Works — Detection Workflow

```
User Input
    │
    ▼
┌─────────────────────────────────────────┐
│         VeriFi Client-Side AI           │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  1. URL Phishing Engine          │   │
│  │  • Trusted TLD check (.gov/.edu) │   │
│  │  • 18 phishing keyword patterns  │   │
│  │  • Seeded deterministic scorer   │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  2. SMS Scam Engine (NLP)        │   │
│  │  • 24-keyword blocklist scan     │   │
│  │  • Single vs. multi-match tiers  │   │
│  │  • Smishing pattern classifier   │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  3. Transaction Behavior Engine  │   │
│  │  • Amount threshold heuristics   │   │
│  │  • Receiver + device fingerprint │   │
│  │  • Simulated ML risk variance    │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
    │
    ▼
AI Risk Analysis Panel
  • Risk Score (0–100%)
  • Status: SAFE / SUSPICIOUS / FRAUD DETECTED
  • AI Reasoning text
  • Threat indicator chips
```

---

## 🔍 Detection Rules

### 1. URL Phishing Detection

| Condition | Status | Risk Score |
|---|---|---|
| URL contains `.gov`, `.edu`, `.nic.in`, `.gov.in` | 🟢 SAFE | 10–20% |
| URL contains phishing keywords (login, secure, verify, bank, account, update, free, kyc…) | 🔴 FRAUD DETECTED | 70–95% |
| No match on either tier | 🟡 SUSPICIOUS | 40–60% |

**Test examples:**
```
SAFE      →  https://incometax.gov.in/pay
FRAUD     →  https://secure-bank-login-verify.com/account
SUSPICIOUS→  https://pay.globalcart.xyz/checkout
```

---

### 2. SMS Scam Detection

Scans message text against a 24-keyword blocklist:

```
click here · kyc · verify account · urgent · bank blocked · otp ·
update details · lottery · free money · won · winner · claim ·
prize · suspended · immediate action · expire · deactivated ·
recharge · cashback · limited time · congratulations · link below ·
reset password · verify now
```

| Matches | Status | Risk Score |
|---|---|---|
| 0 keywords | 🟢 SAFE | 5–20% |
| 1 keyword | 🔴 FRAUD DETECTED | 65–82% |
| 2+ keywords | 🔴 FRAUD DETECTED | 82–95% |

**Test examples:**
```
SAFE   →  "Your order #4821 has been shipped. Delivery by Thursday."
FRAUD  →  "URGENT: Your bank account is blocked. Click here to verify KYC."
```

---

### 3. Transaction Behavior Analysis

Heuristic thresholds simulate an AI behavioral model:

| Amount | Status | Risk Score |
|---|---|---|
| ≤ ₹70,000 | 🟢 SAFE | 5–28% |
| ₹70,001 – ₹1,50,000 | 🟡 SUSPICIOUS | 52–78% |
| > ₹1,50,000 | 🔴 FRAUD DETECTED | 82–97% |

> The risk score is seeded from the combination of **Amount + Receiver + Device ID**, so the same inputs always return the same score — simulating deterministic ML inference.

---

## 🎨 UI Design System

| Element | Value |
|---|---|
| Background | `#050810` (deep space navy) |
| Primary accent | `#00d4ff` (neon blue) |
| Safe indicator | `#00ff88` (neon green) |
| Suspicious indicator | `#ffaa00` (neon amber) |
| Fraud indicator | `#ff3366` (neon red) |
| Font | Inter + JetBrains Mono (Google Fonts) |
| Card style | Glassmorphism — `backdrop-filter: blur(16px)` |
| Animations | CSS keyframe scan rings, pulse dots, bar transitions |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 |
| Styling | Vanilla CSS (no Tailwind) |
| Detection Logic | Client-side JavaScript rule engine |
| Backend (optional) | Python FastAPI + Uvicorn |
| Fonts | Google Fonts (Inter, JetBrains Mono) |
| Version Control | Git + GitHub |

---

## 👨‍💻 Author

**Dhruv Mankame**
- GitHub: [@dhruvmankame](https://github.com/dhruvmankame)
- Email: dhruvmankameclg@gmail.com

---

<p align="center">
  Made with ⚡ for <strong>VeriFi — Pre-Emptive Fraud Defense AI</strong>
</p>
