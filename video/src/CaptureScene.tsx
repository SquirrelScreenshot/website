import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { AppWindow } from "./Chart";
import { C, FONT, Handles, Squirrel, tween } from "./theme";

// Where the drag starts and ends, in video pixels. It frames the chart in the window.
const FROM = { x: 340, y: 280 };
const TO = { x: 1080, y: 760 };
const TRAY = { x: 1920 - 170, y: 1080 - 32 };

const Key: React.FC<{ label: string; pressed: number }> = ({ label, pressed }) => (
  <div style={{ minWidth: 96, padding: "18px 28px", borderRadius: 14, background: "#f4f6f7", color: "#1d2329", fontFamily: FONT, fontSize: 44, fontWeight: 650, textAlign: "center", boxShadow: `0 ${8 - pressed * 6}px 0 #9aa6ad`, translate: `0 ${pressed * 6}px` }}>
    {label}
  </div>
);

const Crosshair: React.FC = () => (
  <svg width="44" height="44" viewBox="-22 -22 44 44" style={{ position: "absolute", translate: "-22px -22px" }}>
    <path d="M-18 0H18M0 -18V18" stroke="#fff" strokeWidth="6" />
    <path d="M-18 0H18M0 -18V18" stroke="#111" strokeWidth="2" />
  </svg>
);

const Arrow: React.FC = () => (
  <svg width="34" height="48" viewBox="0 0 17 24" style={{ position: "absolute" }}>
    <path d="M1 1v19l5-5 3.5 7.5 3-1.4L9 13.8h7z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const CaptureScene: React.FC = () => {
  const f = useCurrentFrame();
  const keys = tween(f, [12, 20], [0, 1]) * tween(f, [40, 48], [1, 0]);
  const press = tween(f, [26, 30], [0, 1]) * tween(f, [34, 38], [1, 0]);
  const overlay = tween(f, [46, 52], [0, 1]) * tween(f, [118, 123], [1, 0]);
  const drag = tween(f, [58, 112], [0, 1]);
  const cur = { x: FROM.x + (TO.x - FROM.x) * drag, y: FROM.y + (TO.y - FROM.y) * drag };
  const toTray = tween(f, [126, 150], [0, 1]);
  const arrow = { x: TO.x + (TRAY.x - TO.x) * toTray, y: TO.y + (TRAY.y - 10 - TO.y) * toTray };

  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #c3d0d6, #8ea2ac)" }}>
      <AppWindow left={260} top={150} />

      {/* Taskbar with the tray icon */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, background: "rgba(22,30,36,.88)", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 34, padding: "0 40px", fontFamily: FONT, fontSize: 22, color: "#e8ecef" }}>
        <Squirrel size={34} tile />
        <div>21:04</div>
      </div>

      {/* The capture overlay: everything dims except the selection */}
      {f >= 46 && f < 124 ? (
        drag > 0 ? (
          <div style={{ position: "absolute", left: FROM.x, top: FROM.y, width: cur.x - FROM.x, height: cur.y - FROM.y, border: `2px solid ${C.russet}`, boxShadow: `0 0 0 4000px rgba(0,0,0,${0.45 * overlay})`, opacity: overlay > 0.98 ? 1 : overlay }}>
            <Handles />
          </div>
        ) : (
          <AbsoluteFill style={{ background: `rgba(0,0,0,${0.45 * overlay})` }} />
        )
      ) : null}

      {f >= 46 && f < 124 ? <div style={{ position: "absolute", left: cur.x, top: cur.y }}><Crosshair /></div> : null}
      {f >= 124 ? <div style={{ position: "absolute", left: arrow.x, top: arrow.y }}><Arrow /></div> : null}

      {/* Hovering the tray icon shows the outcome, as the app does */}
      <div style={{ position: "absolute", right: 70, bottom: 92, padding: "14px 22px", background: "#f4f6f7", color: "#1d2329", borderRadius: 10, fontFamily: FONT, fontSize: 30, boxShadow: "0 10px 30px rgba(0,0,0,.25)", opacity: tween(f, [154, 162], [0, 1]), translate: `0 ${tween(f, [154, 162], [10, 0])}px` }}>
        Squirrel: link copied
      </div>

      <Interactive.Div name="Hotkey" style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, fontFamily: FONT, fontSize: 44, color: "#fff", opacity: keys, scale: 0.9 + 0.1 * keys }}>
        <Key label="Ctrl" pressed={press} />+<Key label="Shift" pressed={press} />+<Key label="S" pressed={press} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
