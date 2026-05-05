import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Activity, ArrowUpRight, CheckCircle2, Clock3, ShieldAlert } from "lucide-react";
import "./styles.css";

const metrics = ["rollout percent", "cohort risk", "guardrail status", "rollback speed"];

const rows = [
  { signal: "New checkout", status: "Pause", score: 82, note: "Conversion guardrail below threshold" },
  { signal: "AI replies", status: "Expand", score: 36, note: "Quality stable for pro users" },
  { signal: "Admin search", status: "Internal", score: 19, note: "Safe to keep at staff-only cohort" }
];

function App() {
  const [selected, setSelected] = useState(rows[0]);
  const average = useMemo(() => Math.round(rows.reduce((total, row) => total + row.score, 0) / rows.length), []);
  const highRisk = rows.filter((row) => row.score >= 75).length;

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">FlagShipper</p>
        <h1>Feature flag planner for staged rollouts, cohorts, and kill-switch decisions.</h1>
        <p>Feature flags reduce risk only when rollout rules and rollback plans are visible. FlagShipper makes launch state easy to reason about.</p>
        <div className="actions">
          <a href="#dashboard">Open dashboard <ArrowUpRight size={16} /></a>
          <a href="https://github.com/NaiveBayesEncrypted/flagshipper" target="_blank" rel="noreferrer">View code</a>
        </div>
      </section>

      <section className="summaryGrid" aria-label="Project metrics">
        <Metric icon={<Activity />} label="Average risk" value={`${average}%`} />
        <Metric icon={<ShieldAlert />} label="High-priority items" value={String(highRisk)} />
        <Metric icon={<Clock3 />} label="Review cadence" value="Daily" />
        <Metric icon={<CheckCircle2 />} label="Workflow state" value="Demo ready" />
      </section>

      <section className="dashboard" id="dashboard">
        <div className="panel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Decision Queue</p>
              <h2>Signals that need attention</h2>
            </div>
            <span>{rows.length} scenarios</span>
          </div>
          <div className="rows">
            {rows.map((row) => (
              <button className={row.signal === selected.signal ? "row active" : "row"} key={row.signal} onClick={() => setSelected(row)}>
                <span>{row.signal}</span>
                <strong>{row.status}</strong>
                <i>{row.score}%</i>
              </button>
            ))}
          </div>
        </div>

        <aside className="panel detail">
          <p className="eyebrow">Recommendation</p>
          <h2>{selected.status}: {selected.signal}</h2>
          <p>{selected.note}</p>
          <div className="scoreBar">
            <span style={{ width: `${selected.score}%` }} />
          </div>
          <ul>
            {metrics.map((metric) => (
              <li key={metric}>{metric}</li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="metric">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

