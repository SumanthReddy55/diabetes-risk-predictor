const riskConfig = {
  Low: { color: "#16a34a", bg: "#f0fdf4", icon: "✅", border: "#86efac" },
  Medium: { color: "#d97706", bg: "#fffbeb", icon: "⚠️", border: "#fcd34d" },
  High: { color: "#dc2626", bg: "#fef2f2", icon: "🚨", border: "#fca5a5" },
};

export default function ResultCard({ result }) {
  const { prediction, probability, risk_level, message } = result;
  const cfg = riskConfig[risk_level];
  const pct = (probability * 100).toFixed(1);

  return (
    <div className="result-card" style={{ background: cfg.bg, borderColor: cfg.border }}>
      <div className="result-header">
        <span className="result-icon">{cfg.icon}</span>
        <div>
          <h3 style={{ color: cfg.color }}>
            {prediction === 1 ? "Diabetes Detected" : "No Diabetes Detected"}
          </h3>
          <p className="result-message">{message}</p>
        </div>
      </div>

      <div className="result-stats">
        <div className="stat">
          <span className="stat-label">Probability</span>
          <span className="stat-value" style={{ color: cfg.color }}>{pct}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Risk Level</span>
          <span className="stat-value" style={{ color: cfg.color }}>{risk_level}</span>
        </div>
      </div>

      <div className="progress-bar-wrap">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%`, background: cfg.color }}
        />
      </div>
      <div className="progress-labels">
        <span>0%</span><span>50%</span><span>100%</span>
      </div>
    </div>
  );
}
