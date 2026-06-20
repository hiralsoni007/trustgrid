import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [stage, setStage] = useState(0);
  const [score, setScore] = useState(40);
  const [alert, setAlert] = useState(false);
  const [logs, setLogs] = useState([{ text: "System Ready", time: getTime(), warn: false }]);
  const [running, setRunning] = useState(false);
  const timers = useRef([]);

  function getTime() {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  function addLog(text, warn = false) {
    setLogs((prev) => [...prev, { text, time: getTime(), warn }]);
  }

  const runSimulation = () => {
    // Clear any previous timers
    timers.current.forEach(clearTimeout);
    timers.current = [];

    setStage(0);
    setScore(40);
    setAlert(false);
    setLogs([{ text: "Simulation initiated", time: getTime(), warn: false }]);
    setRunning(true);

    timers.current.push(
      setTimeout(() => {
        setStage(1);
        addLog("Bank A flagged suspicious onboarding pattern");
      }, 1000)
    );

    timers.current.push(
      setTimeout(() => {
        setStage(2);
        setScore(55);
        addLog("Privacy-preserving fraud signature generated");
      }, 2200)
    );

    timers.current.push(
      setTimeout(() => {
        setStage(3);
        setScore(75);
        addLog("TrustGrid cross-institution correlation active");
      }, 3400)
    );

    timers.current.push(
      setTimeout(() => {
        setStage(4);
        setScore(89);
        addLog("Risk pattern matched at Bank B — elevated confidence");
      }, 4600)
    );

    timers.current.push(
      setTimeout(() => {
        setAlert(true);
        setRunning(false);
        addLog("Fraud Alert Generated — action required", true);
      }, 5800)
    );
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="logo-badge">
          <span className="dot"></span>
          Network Online
        </div>
        <h1 className="title">TrustGrid</h1>
        <p className="subtitle">
          Privacy-preserving national fraud intelligence network for real-time
          cross-institutional threat detection.
        </p>
      </header>

      {/* ── CTA ── */}
      <button
        className="simulate-btn"
        onClick={runSimulation}
        disabled={running}
        id="simulate-button"
      >
        <span className="btn-icon">{running ? "⏳" : "▶"}</span>
        {running ? "Simulation Running…" : "Run Fraud Simulation"}
      </button>

      {/* ── Network Diagram ── */}
      <section className="network-section">
        <div className="network-label">Live Network Topology</div>
        <div className="network">
          <div className={`node bank-a ${stage >= 1 ? "active" : ""}`}>
            <div className="node-status"></div>
            <span className="node-icon">🏦</span>
            <span className="node-title">Bank A</span>
            <span className="node-desc">Suspicious Onboarding</span>
          </div>

          <div className={`connector ${stage >= 2 ? "active" : ""}`}>
            {stage >= 2 && <div className="signal"></div>}
          </div>

          <div className={`node trustgrid-node ${stage >= 2 ? "active" : ""}`}>
            <div className="node-status"></div>
            <span className="node-icon">🛡️</span>
            <span className="node-title">TrustGrid</span>
            <span className="node-desc">Fraud Intelligence Layer</span>
          </div>

          <div className={`connector ${stage >= 3 ? "active" : ""}`}>
            {stage >= 3 && <div className="signal"></div>}
          </div>

          <div className={`node bank-b ${stage >= 4 ? "active" : ""}`}>
            <div className="node-status"></div>
            <span className="node-icon">🏦</span>
            <span className="node-title">Bank B</span>
            <span className="node-desc">Risk Pattern Match</span>
          </div>
        </div>
      </section>

      {/* ── Dashboard ── */}
      <div className="dashboard">
        <div className="score-card" id="confidence-score">
          <div className="card-label">Confidence Score</div>
          <div className="card-value">{score}%</div>
          <div className="card-desc">Dynamic Trust Assessment</div>
        </div>

        <div className="score-card" id="connected-banks">
          <div className="card-label">Connected Banks</div>
          <div className="card-value">15</div>
          <div className="card-desc">Participating Institutions</div>
        </div>

        <div className="score-card" id="fraud-signals">
          <div className="card-label">Fraud Signals</div>
          <div className="card-value">128</div>
          <div className="card-desc">Privacy-Protected Patterns</div>
        </div>
      </div>

      {/* ── Status ── */}
      <div className={`status-bar ${alert ? "alert-mode" : ""}`} id="status-bar">
        <span className="status-dot"></span>
        {logs[logs.length - 1].text}
      </div>

      {/* ── Log Panel ── */}
      <div className="log-panel" id="log-panel">
        <div className="log-header">
          <h2>
            <span>📋</span> Live Event Log
          </h2>
          <span className="log-count">{logs.length} events</span>
        </div>
        <div className="log-body">
          {logs.map((log, i) => (
            <div key={i} className={`log-item ${log.warn ? "warning" : ""}`}>
              <span className="log-time">{log.time}</span>
              <span className="log-dot"></span>
              {log.text}
            </div>
          ))}
        </div>
      </div>

      {/* ── Alert ── */}
      {alert && (
        <div className="alert-panel" id="fraud-alert">
          <div className="alert-header">
            <div className="alert-icon">🚨</div>
            <h2>Fraud Alert Generated</h2>
          </div>
          <div className="alert-grid">
            <div className="alert-stat">
              <div className="stat-label">Confidence</div>
              <div className="stat-value">89%</div>
            </div>
            <div className="alert-stat">
              <div className="stat-label">Banks Involved</div>
              <div className="stat-value">2 Institutions</div>
            </div>
            <div className="alert-stat">
              <div className="stat-label">Risk Level</div>
              <div className="stat-value">🔴 High</div>
            </div>
            <div className="alert-stat">
              <div className="stat-label">Recommended Action</div>
              <div className="stat-value">Additional Verification</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;