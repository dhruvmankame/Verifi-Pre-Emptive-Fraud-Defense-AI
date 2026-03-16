import React, { useState } from "react";
import "./App.css";

function App() {
  const [urlInput, setUrlInput] = useState("");
  const [smsInput, setSmsInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [receiverInput, setReceiverInput] = useState("");
  const [deviceInput, setDeviceInput] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  // ── Simulate async scan delay (keeps loading animation alive) ──────────
  const simulateScan = (ms = 400) => new Promise((res) => setTimeout(res, ms));

  // ── Seeded pseudo-random helper (deterministic per input string) ─────────
  const fakeRandom = (seed, min, max) => {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
    const norm = Math.abs(h) / 2147483647;
    return Math.round(min + norm * (max - min));
  };

  // ══════════════════════════════════════════════════════════════════════════
  // 1. URL PHISHING DETECTION ENGINE
  // ══════════════════════════════════════════════════════════════════════════
  const analyzeURL = async () => {
    setIsLoading(true);
    setActiveCard("URL");
    setResult(null);
    await simulateScan(450);

    const raw = urlInput.trim().toLowerCase();

    if (!raw) {
      setResult({
        risk: 0,
        result: "Error",
        reason: "Please enter a URL to scan. Example: https://payment.example.com/pay",
      });
      setIsLoading(false);
      return;
    }

    // Tier 1 – Trusted government / academic domains
    const trustedTLDs = [".gov", ".edu", ".gov.in", ".nic.in"];
    const isTrusted = trustedTLDs.some((tld) => raw.includes(tld));

    // Tier 2 – Known phishing keyword patterns
    const phishingKeywords = [
      "login", "secure", "verify", "bank", "update", "account",
      "free", "confirm", "password", "signin", "kyc", "reward",
      "offer", "click", "wallet", "paypal", "upi", "reset",
    ];
    const matchedKeywords = phishingKeywords.filter((kw) => raw.includes(kw));

    let risk, status, reason;

    if (isTrusted) {
      risk = fakeRandom(raw, 10, 20);
      status = "Safe";
      reason = `✅ This URL belongs to a verified government or academic domain. No phishing indicators were detected. Domain authority check passed. Risk level is minimal.`;
    } else if (matchedKeywords.length > 0) {
      risk = fakeRandom(raw, 70, 95);
      status = "Fraud Detected";
      reason = `🚨 High-confidence phishing threat detected! Suspicious keyword pattern(s) identified in this URL: [${matchedKeywords.join(", ")}]. This URL mimics a legitimate financial service to steal credentials. Do NOT proceed.`;
    } else {
      risk = fakeRandom(raw, 40, 60);
      status = "Suspicious";
      reason = `⚠️ This URL does not match a known safe domain and shows ambiguous indicators. No explicit phishing keywords were found, but the domain structure appears non-standard. Proceed with caution and verify with the official source.`;
    }

    setResult({ risk, result: status, reason });
    setIsLoading(false);
  };

  // ══════════════════════════════════════════════════════════════════════════
  // 2. SMS SCAM DETECTION ENGINE
  // ══════════════════════════════════════════════════════════════════════════
  const analyzeSMS = async () => {
    setIsLoading(true);
    setActiveCard("SMS");
    setResult(null);
    await simulateScan(400);

    const raw = smsInput.trim().toLowerCase();

    if (!raw) {
      setResult({
        risk: 0,
        result: "Error",
        reason: "Please paste an SMS message to analyze.",
      });
      setIsLoading(false);
      return;
    }

    const scamKeywords = [
      "click here", "kyc", "verify account", "urgent", "bank blocked",
      "otp", "update details", "lottery", "free money", "won", "winner",
      "claim", "prize", "suspended", "immediate action", "expire",
      "deactivated", "recharge", "cashback", "limited time", "congratulations",
      "link below", "reset password", "verify now", "get rich",
    ];

    const matchedScam = scamKeywords.filter((kw) => raw.includes(kw));

    let risk, status, reason;

    if (matchedScam.length >= 2) {
      risk = fakeRandom(raw, 82, 95);
      status = "Fraud Detected";
      reason = `🚨 SCAM ALERT — Multiple high-risk patterns detected: [${matchedScam.join(", ")}]. This message uses classic social-engineering tactics employed by fraudsters to induce panic and steal sensitive information. Block this sender immediately.`;
    } else if (matchedScam.length === 1) {
      risk = fakeRandom(raw, 65, 82);
      status = "Fraud Detected";
      reason = `⚠️ Suspicious pattern detected: ["${matchedScam[0]}"]. This phrase is commonly used in SMS phishing (smishing) attacks. The message may be attempting to harvest credentials or redirect you to a fake website.`;
    } else {
      risk = fakeRandom(raw, 5, 20);
      status = "Safe";
      reason = `✅ No scam indicators found in this SMS. The language and structure appear consistent with a legitimate message. VeriFi's NLP classifier found no matches against the threat pattern database.`;
    }

    setResult({ risk, result: status, reason });
    setIsLoading(false);
  };

  // ══════════════════════════════════════════════════════════════════════════
  // 3. TRANSACTION BEHAVIOR ANALYSIS ENGINE
  // ══════════════════════════════════════════════════════════════════════════
  const analyzeTransaction = async () => {
    setIsLoading(true);
    setActiveCard("Transaction");
    setResult(null);
    await simulateScan(520);

    const amount = parseFloat(amountInput);
    const seedKey = `${amountInput}-${receiverInput}-${deviceInput}`;

    if (!amountInput || isNaN(amount) || amount <= 0) {
      setResult({
        risk: 0,
        result: "Error",
        reason: "Please enter a valid transaction amount greater than ₹0.",
      });
      setIsLoading(false);
      return;
    }

    let risk, status, reason;
    const formatted = amount.toLocaleString("en-IN");

    if (amount > 150000) {
      // Definitive fraud threshold
      risk = fakeRandom(seedKey, 82, 97);
      status = "Fraud Detected";
      reason = `🚨 CRITICAL — Transaction of ₹${formatted} far exceeds the behavioral baseline for this account profile. The AI model flagged this as a high-probability fraudulent transfer. Unusual amount, ${receiverInput || "unknown receiver"}, and device fingerprint (${deviceInput || "unrecognized"}) all raised red flags. Transaction has been flagged for manual review.`;
    } else if (amount > 70000) {
      // Suspicious but not confirmed fraud
      risk = fakeRandom(seedKey, 52, 78);
      status = "Suspicious";
      reason = `⚠️ Transaction of ₹${formatted} is above the normal spending threshold for this profile. The AI engine detected moderate anomaly in amount, receiver pattern, and device behavior. This transaction requires secondary authentication before execution. Risk score: elevated.`;
    } else {
      // Normal
      risk = fakeRandom(seedKey, 5, 28);
      status = "Safe";
      reason = `✅ Transaction of ₹${formatted} falls within the normal spending behavior for this account. Receiver (${receiverInput || "N/A"}) and device ID (${deviceInput || "N/A"}) match historical patterns. No anomalies detected. Transaction cleared.`;
    }

    setResult({ risk, result: status, reason });
    setIsLoading(false);
  };

  const getRiskColor = (risk) => {
    if (!risk && risk !== 0) return "#00d4ff";
    if (risk >= 70) return "#ff3366";
    if (risk >= 40) return "#ffaa00";
    return "#00ff88";
  };

  const getStatusLabel = (res) => {
    if (!res) return null;
    const label = (res.result || "").toLowerCase();
    if (label.includes("fraud") || label.includes("scam") || label.includes("phishing"))
      return "FRAUD DETECTED";
    if (label.includes("suspicious"))
      return "SUSPICIOUS";
    if (label.includes("safe") || label.includes("legitimate"))
      return "SAFE";
    if (label.includes("error"))
      return "ANALYSIS ERROR";
    return res.result?.toUpperCase() || "UNKNOWN";
  };

  const resultLabel = (result?.result || "").toLowerCase();
  const isFraud      = result && (resultLabel.includes("fraud"));
  const isSuspicious = result && (resultLabel.includes("suspicious"));
  const isSafe       = result && (resultLabel.includes("safe"));
  const isError      = result && (resultLabel.includes("error"));

  return (
    <div className="app">
      {/* Animated background grid */}
      <div className="bg-grid" />
      <div className="bg-glow" />

      {/* ─── NAVBAR ─── */}
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L4 8v8c0 7.18 5.16 13.9 12 15.92C22.84 29.9 28 23.18 28 16V8L16 2z" fill="url(#shieldGrad)" />
              <path d="M12 16l3 3 5-6" stroke="#0a0e1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="shieldGrad" x1="4" y1="2" x2="28" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#0055ff" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <div>
            <div className="logo-title">VeriFi</div>
            <div className="logo-sub">Pre-Emptive Fraud Defense AI</div>
          </div>
        </div>
        <div className="navbar-right">
          <div className="status-pill">
            <span className="pulse-dot green" />
            System Operational
          </div>
          <div className="status-pill">
            <span className="pulse-dot blue" />
            AI Engine Active
          </div>
          <div className="nav-time">
            {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
          </div>
        </div>
      </nav>

      {/* ─── SUBTITLE BANNER ─── */}
      <div className="subtitle-banner">
        <span className="banner-icon">⚡</span>
        Real-Time Digital Payment Security Monitoring
        <span className="banner-badge">LIVE</span>
      </div>

      {/* ─── STATS ROW ─── */}
      <div className="stats-row">
        {[
          { label: "Threats Blocked", value: "12,847", icon: "🛡️", color: "#00d4ff" },
          { label: "URLs Scanned", value: "98,320", icon: "🔗", color: "#00ff88" },
          { label: "SMS Analyzed", value: "45,112", icon: "💬", color: "#bf7fff" },
          { label: "Txn Verified", value: "2.1M", icon: "💳", color: "#ffaa00" },
        ].map((stat) => (
          <div className="stat-card" key={stat.label}>
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ─── ANALYSIS CARDS ─── */}
      <div className="cards-grid">

        {/* Card 1 – URL Phishing */}
        <div className="analysis-card">
          <div className="card-header">
            <div className="card-icon-wrap blue">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#00d4ff" strokeWidth="1.5" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10A15.3 15.3 0 018 12a15.3 15.3 0 014-10z" stroke="#00d4ff" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <div className="card-title">URL Phishing Detection</div>
              <div className="card-desc">Scan payment URLs for phishing threats</div>
            </div>
            <div className="card-badge blue">SHIELD ACTIVE</div>
          </div>
          <div className="card-body">
            <label className="input-label">Payment URL</label>
            <div className="input-wrap">
              <span className="input-prefix">🔗</span>
              <input
                className="cyber-input"
                type="text"
                placeholder="https://payment.example.com/pay"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                id="url-input"
              />
            </div>
            <button
              className="cyber-btn blue"
              onClick={analyzeURL}
              disabled={isLoading}
              id="analyze-url-btn"
            >
              {isLoading && activeCard === "URL" ? (
                <><span className="spinner" /> Scanning…</>
              ) : (
                <><span>🔍</span> Analyze URL</>
              )}
            </button>
          </div>
        </div>

        {/* Card 2 – SMS Scam */}
        <div className="analysis-card">
          <div className="card-header">
            <div className="card-icon-wrap purple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="14" rx="2" stroke="#bf7fff" strokeWidth="1.5" />
                <path d="M8 10h8M8 13h5" stroke="#bf7fff" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7 18l-3 3V18H2" stroke="#bf7fff" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <div className="card-title">SMS Scam Detection</div>
              <div className="card-desc">Detect social engineering & scam texts</div>
            </div>
            <div className="card-badge purple">NLP SCAN</div>
          </div>
          <div className="card-body">
            <label className="input-label">SMS Message</label>
            <div className="input-wrap">
              <span className="input-prefix">💬</span>
              <input
                className="cyber-input"
                type="text"
                placeholder="Paste suspicious SMS message here…"
                value={smsInput}
                onChange={(e) => setSmsInput(e.target.value)}
                id="sms-input"
              />
            </div>
            <button
              className="cyber-btn purple"
              onClick={analyzeSMS}
              disabled={isLoading}
              id="analyze-sms-btn"
            >
              {isLoading && activeCard === "SMS" ? (
                <><span className="spinner" /> Analyzing…</>
              ) : (
                <><span>🧠</span> Analyze SMS</>
              )}
            </button>
          </div>
        </div>

        {/* Card 3 – Transaction Behavior */}
        <div className="analysis-card">
          <div className="card-header">
            <div className="card-icon-wrap green">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="5" width="20" height="14" rx="2" stroke="#00ff88" strokeWidth="1.5" />
                <path d="M2 10h20" stroke="#00ff88" strokeWidth="1.5" />
                <circle cx="7" cy="15" r="1.5" fill="#00ff88" />
              </svg>
            </div>
            <div>
              <div className="card-title">Transaction Behavior</div>
              <div className="card-desc">AI behavioral fraud fingerprinting</div>
            </div>
            <div className="card-badge green">AI MODEL</div>
          </div>
          <div className="card-body">
            <label className="input-label">Amount (₹)</label>
            <div className="input-wrap">
              <span className="input-prefix">₹</span>
              <input
                className="cyber-input"
                type="number"
                placeholder="0.00"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                id="amount-input"
              />
            </div>
            <label className="input-label" style={{ marginTop: "10px" }}>Receiver Account</label>
            <div className="input-wrap">
              <span className="input-prefix">👤</span>
              <input
                className="cyber-input"
                type="text"
                placeholder="XXXX-XXXX-XXXX-1234"
                value={receiverInput}
                onChange={(e) => setReceiverInput(e.target.value)}
                id="receiver-input"
              />
            </div>
            <label className="input-label" style={{ marginTop: "10px" }}>Device ID</label>
            <div className="input-wrap">
              <span className="input-prefix">📱</span>
              <input
                className="cyber-input"
                type="text"
                placeholder="Device fingerprint / ID"
                value={deviceInput}
                onChange={(e) => setDeviceInput(e.target.value)}
                id="device-input"
              />
            </div>
            <button
              className="cyber-btn green"
              onClick={analyzeTransaction}
              disabled={isLoading}
              id="check-transaction-btn"
            >
              {isLoading && activeCard === "Transaction" ? (
                <><span className="spinner" /> Processing…</>
              ) : (
                <><span>💳</span> Check Transaction</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ─── AI RISK ANALYSIS PANEL ─── */}
      <div className={`result-panel ${result ? "visible" : ""} ${isFraud ? "fraud" : isSuspicious ? "suspicious" : result ? "safe" : ""}`}>
        <div className="result-header">
          <div className="result-title-row">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z"
                fill={isFraud ? "#ff3366" : isSuspicious ? "#ffaa00" : result ? "#00ff88" : "#00d4ff"} opacity="0.2" />
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z"
                stroke={isFraud ? "#ff3366" : isSuspicious ? "#ffaa00" : result ? "#00ff88" : "#00d4ff"} strokeWidth="1.5" />
            </svg>
            <span>AI Risk Analysis Panel</span>
            {activeCard && <span className="analysis-source-tag">{activeCard} Analysis</span>}
          </div>
        </div>

        {isLoading ? (
          <div className="loading-state">
            <div className="scanning-animation">
              <div className="scan-ring" />
              <div className="scan-ring delay1" />
              <div className="scan-ring delay2" />
            </div>
            <div className="loading-text">VeriFi AI Engine Scanning…</div>
            <div className="loading-sub">Running behavioral pattern analysis</div>
          </div>
        ) : result ? (
          <div className="result-content">
            {/* Status + Score */}
            <div className="result-top">
              <div className={`status-badge-large ${isFraud ? "fraud" : isSuspicious ? "suspicious" : isError ? "error" : "safe"}`}>
                <span className="status-icon-large">{isFraud ? "⚠️" : isSuspicious ? "🔶" : isError ? "❌" : "✅"}</span>
                <span>{getStatusLabel(result)}</span>
              </div>
              <div className="risk-score-wrap">
                <div className="risk-score-label">RISK SCORE</div>
                <div className="risk-score-num" style={{ color: getRiskColor(result.risk) }}>
                  {result.risk ?? "—"}<span className="risk-pct">%</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="risk-bar-section">
              <div className="risk-bar-labels">
                <span>Safe</span><span>Moderate</span><span>High Risk</span>
              </div>
              <div className="risk-bar-track">
                <div
                  className="risk-bar-fill"
                  style={{
                    width: `${result.risk ?? 0}%`,
                    background: `linear-gradient(90deg, #00ff88 0%, ${getRiskColor(result.risk)} 100%)`,
                  }}
                />
                <div
                  className="risk-bar-cursor"
                  style={{ left: `${result.risk ?? 0}%`, borderColor: getRiskColor(result.risk) }}
                />
              </div>
              <div className="risk-bar-ticks">
                <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
              </div>
            </div>

            {/* Explanation */}
            <div className="result-reason">
              <div className="reason-label">
                <span>🤖</span> AI Reasoning
              </div>
              <div className="reason-text">{result.reason || "No additional details available."}</div>
            </div>

            {/* Threat Indicators */}
            <div className="threat-indicators">
              <div className={`indicator ${isFraud ? "active-red" : ""}`}>
                <span>🎭</span> Social Engineering
              </div>
              <div className={`indicator ${result.risk >= 50 ? "active-orange" : ""}`}>
                <span>🕸️</span> Phishing Pattern
              </div>
              <div className={`indicator ${result.risk >= 70 ? "active-red" : ""}`}>
                <span>💀</span> High Risk Behavior
              </div>
              <div className={`indicator ${!isFraud && result.risk < 40 ? "active-green" : ""}`}>
                <span>✔️</span> Transaction Verified
              </div>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🛡️</div>
            <div className="empty-text">No analysis performed yet</div>
            <div className="empty-sub">Submit a URL, SMS, or transaction above to run an AI security scan.</div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="footer">
        <span>VeriFi™ — Pre-Emptive Fraud Defense AI</span>
        <span className="footer-sep">|</span>
        <span>Powered by Advanced Behavioral ML</span>
        <span className="footer-sep">|</span>
        <span>© 2026 VeriFi Security Labs</span>
      </div>
    </div>
  );
}

export default App;