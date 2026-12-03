import { FONT } from "./theme";

// The thing being screenshotted: a small chart in a clean, ordinary app window.
const DAYS = [
  ["Mon", 0.42],
  ["Tue", 0.55],
  ["Wed", 0.48],
  ["Thu", 0.71],
  ["Fri", 0.93],
  ["Sat", 0.62],
  ["Sun", 0.38],
] as const;

export const WINDOW = { width: 1000, height: 640 };
/** The part of the window that gets selected, in window coordinates: the chart card. */
export const SELECTION = { x: 40, y: 92, width: 580, height: 508 };

const Chart: React.FC = () => (
  <div style={{ position: "absolute", left: 64, top: 116, width: 532, height: 460, fontFamily: FONT, color: "#16202a" }}>
    <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.01em" }}>Signups this week</div>
    <div style={{ fontSize: 22, color: "#2e7d4f", marginTop: 6, fontWeight: 600 }}>+18% on last week</div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, height: 300, display: "flex", alignItems: "flex-end", gap: 18 }}>
      {DAYS.map(([day, v]) => (
        <div key={day} style={{ flex: 1, height: `${v * 100}%`, background: day === "Fri" ? "#2f6fb0" : "#c6d7e8", borderRadius: 10 }} />
      ))}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", gap: 18, fontSize: 19, color: "#6b7785" }}>
      {DAYS.map(([day]) => (
        <div key={day} style={{ flex: 1, textAlign: "center" }}>{day}</div>
      ))}
    </div>
  </div>
);

/** A light app window: title bar with Windows-style controls, the chart card, and a notes column. */
export const AppWindow: React.FC = () => (
  <div style={{ position: "relative", width: WINDOW.width, height: WINDOW.height, background: "#f4f6f8", borderRadius: 18, overflow: "hidden", fontFamily: FONT, boxShadow: "0 40px 100px rgba(5, 15, 10, .45), 0 0 0 1px rgba(255,255,255,.06)" }}>
    <div style={{ height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", fontSize: 20, color: "#4a5561" }}>
      <span style={{ fontWeight: 600 }}>Weekly review</span>
      <span style={{ display: "flex", gap: 26, alignItems: "center" }}>
        <span style={{ width: 14, height: 2, background: "#8a949e" }} />
        <span style={{ width: 13, height: 13, border: "2px solid #8a949e", borderRadius: 2 }} />
        <span style={{ fontSize: 22, lineHeight: 1, color: "#8a949e" }}>✕</span>
      </span>
    </div>
    <div style={{ position: "absolute", left: SELECTION.x, top: SELECTION.y, width: SELECTION.width, height: SELECTION.height, background: "#ffffff", borderRadius: 14, boxShadow: "0 2px 10px rgba(20, 30, 40, .06)" }} />
    <Chart />
    <div style={{ position: "absolute", left: 660, top: 116, width: 300, fontSize: 21, lineHeight: 1.55, color: "#4a5561" }}>
      <div style={{ fontSize: 26, fontWeight: 700, color: "#16202a", marginBottom: 12 }}>Notes</div>
      Friday's launch post did most of the work.
      <div style={{ marginTop: 22, height: 12, width: "86%", borderRadius: 6, background: "#e3e8ee" }} />
      <div style={{ marginTop: 12, height: 12, width: "64%", borderRadius: 6, background: "#e3e8ee" }} />
      <div style={{ marginTop: 12, height: 12, width: "74%", borderRadius: 6, background: "#e3e8ee" }} />
    </div>
  </div>
);
