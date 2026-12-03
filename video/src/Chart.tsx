import { FONT } from "./theme";

// The thing being screenshotted: a small chart in an ordinary app window.
const DAYS = [
  ["Mon", 0.42],
  ["Tue", 0.55],
  ["Wed", 0.48],
  ["Thu", 0.71],
  ["Fri", 0.93],
  ["Sat", 0.62],
  ["Sun", 0.38],
] as const;

export const CHART_BOX = { x: 100, y: 150, width: 700, height: 440 }; // inside the window, in px

export const Chart: React.FC = () => (
  <div style={{ position: "absolute", left: CHART_BOX.x, top: CHART_BOX.y, width: CHART_BOX.width, height: CHART_BOX.height, fontFamily: FONT, color: "#1d2329" }}>
    <div style={{ fontSize: 30, fontWeight: 700 }}>Signups this week</div>
    <div style={{ fontSize: 22, color: "#5c6670", marginTop: 4 }}>+18% on last week</div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, height: 290, display: "flex", alignItems: "flex-end", gap: 26, borderBottom: "2px solid #d5dbe0" }}>
      {DAYS.map(([day, v]) => (
        <div key={day} style={{ flex: 1, height: `${v * 100}%`, background: day === "Fri" ? "#3c6e9e" : "#9db8d2", borderRadius: "6px 6px 0 0" }} />
      ))}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", gap: 26, fontSize: 20, color: "#5c6670" }}>
      {DAYS.map(([day]) => (
        <div key={day} style={{ flex: 1, textAlign: "center" }}>{day}</div>
      ))}
    </div>
  </div>
);

/** The app window the chart lives in, with a few lines of notes beside it. */
export const AppWindow: React.FC<{ left: number; top: number }> = ({ left, top }) => (
  <div style={{ position: "absolute", left, top, width: 1400, height: 700, background: "#f7f8f9", borderRadius: 14, boxShadow: "0 30px 80px rgba(10,20,30,.35)", overflow: "hidden", fontFamily: FONT }}>
    <div style={{ height: 56, background: "#e9edf0", display: "flex", alignItems: "center", padding: "0 24px", fontSize: 22, color: "#39424a" }}>Weekly review</div>
    <Chart />
    <div style={{ position: "absolute", left: 900, top: 150, width: 420, fontSize: 24, lineHeight: 1.6, color: "#39424a" }}>
      <div style={{ fontSize: 30, fontWeight: 700, color: "#1d2329", marginBottom: 12 }}>Notes</div>
      Friday's launch post did most of the work. Worth sharing the chart with the team before Monday's call.
    </div>
  </div>
);
