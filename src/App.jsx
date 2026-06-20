import { useState } from "react";
import "./App.css";

function App() {
  const [stage, setStage] = useState(0);
  const [score, setScore] = useState(40);
  const [alert, setAlert] = useState(false);
  const [logs, setLogs] = useState(["System Ready"]);

  const runSimulation = () => {
    setStage(0);
    setScore(40);
    setAlert(false);
    setLogs(["Simulation Started"]);

    setTimeout(() => {
      setStage(1);
      setLogs((prev) => [...prev, "Bank A detected suspicious onboarding"]);
    }, 1000);

    setTimeout(() => {
      setStage(2);
      setScore(55);
      setLogs((prev) => [...prev, "Fraud signature generated"]);
    }, 2000);

    setTimeout(() => {
      setStage(3);
      setScore(75);
      setLogs((prev) => [...prev, "TrustGrid correlation running"]);
    }, 3000);

    setTimeout(() => {
      setStage(4);
      setScore(89);
      setLogs((prev) => [...prev, "Risk pattern matched at Bank B"]);
    }, 4000);

    setTimeout(() => {
      setAlert(true);
      setLogs((prev) => [...prev, "⚠ Fraud Alert Generated"]);
    }, 5000);
  };

  return (
    <div className="app">
      <h1 className="title">TrustGrid</h1>

      <p className="subtitle">
        Privacy-Preserving National Fraud Intelligence Network
      </p>

      <button className="simulate-btn" onClick={runSimulation}>
        Run Fraud Simulation
      </button>

      <div className="network">
        <div className={`bank ${stage >= 1 ? "active" : ""}`}>
          <h2>🏦 Bank A</h2>
          <p>Suspicious Onboarding</p>
        </div>

        <div className="connector">
          {stage >= 2 && <div className="signal"></div>}
        </div>

        <div className={`trustgrid ${stage >= 2 ? "active" : ""}`}>
          <h2>🛡 TrustGrid</h2>
          <p>Fraud Intelligence Layer</p>
        </div>

        <div className="connector">
          {stage >= 3 && <div className="signal"></div>}
        </div>

        <div className={`bank ${stage >= 4 ? "active" : ""}`}>
          <h2>🏦 Bank B</h2>
          <p>Risk Pattern Match</p>
        </div>
      </div>

      <div className="dashboard">
        <div className="score-card">
          <h3>Identity Confidence Score</h3>
          <div className="score">{score}</div>
          <p>Dynamic Trust Assessment</p>
        </div>

        <div className="score-card">
          <h3>Connected Banks</h3>
          <div className="score">15</div>
          <p>Participating Institutions</p>
        </div>

        <div className="score-card">
          <h3>Fraud Signals</h3>
          <div className="score">128</div>
          <p>Privacy Protected Patterns</p>
        </div>
      </div>

      <div className="status">
        {logs[logs.length - 1]}
      </div>

      <div className="log-panel">
        <h2>Live Event Log</h2>

        {logs.map((log, i) => (
          <div key={i} className="log-item">
            {log}
          </div>
        ))}
      </div>

      {alert && (
        <div className="alert">
          <h2>⚠ Fraud Alert Generated</h2>
          <p>Confidence Score: 89%</p>
          <p>Banks Involved: 2</p>
          <p>Risk Level: High</p>
          <p>Action: Additional Verification Required</p>
        </div>
      )}
    </div>
  );
}

export default App;