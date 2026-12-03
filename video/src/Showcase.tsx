import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { AppWindow, WINDOW } from "./Chart";
import { C, FONT, Handles, Squirrel, tween } from "./theme";

// One continuous shot: captions on the left tell the three steps, the product plays out on the right.
// Anything that isn't real app UI is a caption, so nothing on screen pretends to be a feature.

const WIN = { x: 820, y: 210 }; // where the app window sits
const SEL = { x: 30, y: 82, w: 600, h: 528 }; // the dragged selection, in window coordinates
const LINK = "https://sqrl.abdullahcxd.org/i/dL4Bhi_A8Iyd_-09";

/** The selected part of the window, as a standalone image. */
const Capture: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div style={{ width: SEL.w * scale, height: SEL.h * scale, overflow: "hidden", borderRadius: 14 * scale }}>
    <div style={{ scale, transformOrigin: "0 0", translate: `${-SEL.x * scale}px ${-SEL.y * scale}px`, width: WINDOW.width }}>
      <AppWindow />
    </div>
  </div>
);

const Key: React.FC<{ label: string; down: number }> = ({ label, down }) => (
  <div style={{ minWidth: 112, padding: "20px 30px", borderRadius: 18, background: "#f4f6f8", color: "#16202a", fontFamily: FONT, fontSize: 46, fontWeight: 650, textAlign: "center", boxShadow: `0 ${10 - down * 8}px 0 #9fb0a4, 0 20px 40px rgba(0,0,0,.25)`, translate: `0 ${down * 8}px` }}>
    {label}
  </div>
);

const Crosshair: React.FC = () => (
  <svg width="48" height="48" viewBox="-24 -24 48 48" style={{ position: "absolute", translate: "-24px -24px" }}>
    <path d="M-19 0H19M0 -19V19" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <path d="M-19 0H19M0 -19V19" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** A caption step: russet number square (as on the website), big title, quieter line under it. */
const Caption: React.FC<{ f: number; from: number; to: number; n?: number; title: string; sub: string }> = ({ f, from, to, n, title, sub }) => {
  const shown = tween(f, [from, from + 14], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (shown <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 120, top: 380, width: 620, opacity: shown, translate: `0 ${(1 - tween(f, [from, from + 14], [0, 1])) * 28 - (1 - tween(f, [to - 10, to], [1, 0])) * 14}px` }}>
      {n ? (
        <div style={{ width: 58, height: 58, border: `3px solid ${C.russet}`, display: "grid", placeItems: "center", fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.lichen, marginBottom: 34 }}>{n}</div>
      ) : null}
      <div style={{ fontFamily: FONT, fontSize: 88, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: C.lichen }}>{title}</div>
      <div style={{ fontFamily: FONT, fontSize: 40, color: C.moss, marginTop: 26, lineHeight: 1.3 }}>{sub}</div>
    </div>
  );
};

export const Showcase: React.FC = () => {
  const f = useCurrentFrame();

  // Step 1: the shortcut.
  const keysIn = tween(f, [10, 22], [0, 1]) * tween(f, [62, 72], [1, 0]);
  const key = (at: number) => tween(f, [at, at + 4], [0, 1]) * tween(f, [50, 56], [1, 0]);
  // Step 2: dim, then drag.
  const veil = tween(f, [64, 72], [0, 1]) * tween(f, [146, 154], [1, 0]);
  const drag = tween(f, [84, 140], [0, 1]);
  const a = { x: WIN.x + SEL.x, y: WIN.y + SEL.y };
  const cursor = { x: a.x + SEL.w * drag, y: a.y + SEL.h * drag };
  // Step 3: the selection lifts off as a captured image.
  const lift = tween(f, [150, 178], [0, 1]);
  const card = {
    x: a.x + (1050 - a.x) * lift,
    y: a.y + (250 - a.y) * lift,
    scale: 1 + 0.1 * lift,
  };
  // Step 4: the link, in a chat.
  const stageOut = tween(f, [238, 254], [1, 0]);
  const chatIn = tween(f, [250, 268], [0, 1]) * tween(f, [366, 378], [1, 0]);
  const sent = tween(f, [284, 296], [0, 1]);
  const unfurl = tween(f, [306, 324], [0, 1]);
  // Outro.
  const outro = tween(f, [380, 396], [0, 1]);
  const draw = tween(f, [384, 408], [100, 0]);

  return (
    <AbsoluteFill style={{ background: C.pine, fontFamily: FONT }}>
      <Caption f={f} from={0} to={78} n={1} title="Press the shortcut" sub="From any app, Ctrl + Shift + S." />
      <Caption f={f} from={78} to={160} n={2} title="Drag over anything" sub="Only what you select is captured." />
      <Caption f={f} from={162} to={252} n={3} title="It's on your clipboard" sub="And saved to your Pictures folder." />
      <Caption f={f} from={256} to={376} title="Or share it as a link" sub="Switch on uploading in Settings, and links preview anywhere you paste them." />

      {/* The app window, which dims and then steps back as the capture lifts off. */}
      <div style={{ position: "absolute", left: WIN.x, top: WIN.y, opacity: tween(f, [0, 16], [0, 1]) * (1 - 0.75 * lift) * stageOut, translate: `0 ${tween(f, [0, 16], [30, 0])}px`, scale: 1 - 0.04 * lift }}>
        <AppWindow />
        <div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", opacity: veil }}>
          {drag <= 0 ? (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.45)" }} />
          ) : (
            <div style={{ position: "absolute", left: SEL.x, top: SEL.y, width: SEL.w * drag, height: SEL.h * drag, boxShadow: "0 0 0 3000px rgba(0,0,0,.45)" }} />
          )}
        </div>
      </div>

      {/* The russet selection, as the app draws it. */}
      {f >= 84 && f < 150 ? (
        <div style={{ position: "absolute", left: a.x, top: a.y, width: SEL.w * drag, height: SEL.h * drag, border: `3px solid ${C.russet}` }}>
          <Handles size={14} />
        </div>
      ) : null}
      {f >= 70 && f < 150 ? (
        <div style={{ position: "absolute", left: f < 84 ? a.x : cursor.x, top: f < 84 ? a.y : cursor.y, opacity: tween(f, [70, 76], [0, 1]) * tween(f, [144, 150], [1, 0]) }}>
          <Crosshair />
        </div>
      ) : null}

      {/* The capture, lifted off the window. */}
      {f >= 148 && f < 256 ? (
        <div style={{ position: "absolute", left: card.x, top: card.y, scale: card.scale, transformOrigin: "0 0", opacity: stageOut, borderRadius: 14, boxShadow: `0 ${30 * lift}px ${80 * lift}px rgba(0,0,0,${0.45 * lift}), 0 0 0 ${3 * (1 - lift)}px ${C.russet}` }}>
          <Capture />
        </div>
      ) : null}

      {/* The shortcut, pressed one key after another. */}
      {keysIn > 0 ? (
        <Interactive.Div name="Keys" style={{ position: "absolute", left: WIN.x, width: WINDOW.width, top: 880, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, fontSize: 48, color: C.moss, opacity: keysIn, scale: 0.92 + 0.08 * keysIn }}>
          <Key label="Ctrl" down={key(22)} />+<Key label="Shift" down={key(28)} />+<Key label="S" down={key(34)} />
        </Interactive.Div>
      ) : null}

      {/* A plain chat: the link is posted and unfurls into a preview of the capture. */}
      {chatIn > 0 ? (
        <div style={{ position: "absolute", left: WIN.x + 40, top: 200, width: 920, height: 680, background: "#f4f6f8", borderRadius: 18, boxShadow: "0 40px 100px rgba(5,15,10,.45)", overflow: "hidden", opacity: chatIn, translate: `0 ${(1 - tween(f, [250, 268], [0, 1])) * 30}px` }}>
          <div style={{ height: 68, display: "flex", alignItems: "center", padding: "0 34px", fontSize: 26, fontWeight: 700, color: "#16202a", borderBottom: "1px solid #e3e8ee" }}>Team chat</div>
          <div style={{ padding: "26px 34px", fontSize: 26, lineHeight: 1.45, color: "#3d4752" }}>
            <div style={{ fontWeight: 700, color: "#16202a" }}>Sam</div>
            <div>Anyone have the signups chart?</div>
            <div style={{ marginTop: 26, opacity: sent, translate: `0 ${(1 - sent) * 20}px` }}>
              <div style={{ fontWeight: 700, color: "#16202a" }}>You</div>
              <div style={{ color: "#2f6fb0", textDecoration: "underline" }}>{LINK}</div>
              <div style={{ marginTop: 16, width: 420, padding: "16px 18px", borderLeft: `6px solid ${C.russet}`, background: "#e9edf1", borderRadius: 10, opacity: unfurl, translate: `0 ${(1 - unfurl) * 14}px` }}>
                <div style={{ fontSize: 21, fontWeight: 700, color: "#16202a", marginBottom: 10 }}>Squirrel</div>
                <Capture scale={0.6} />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Outro: the squirrel inside a selection that draws itself, like a drag. */}
      {outro > 0 ? (
        <AbsoluteFill style={{ background: C.pine, opacity: outro, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 110 }}>
          <div style={{ position: "relative", width: 360, height: 360, border: `3px solid ${C.russet}`, clipPath: `inset(-14px ${draw}% ${draw}% -14px)` }}>
            <Squirrel size={354} />
            <Handles size={16} />
          </div>
          <div style={{ color: C.lichen }}>
            <Interactive.Div name="Name" style={{ fontSize: 150, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, opacity: tween(f, [396, 410], [0, 1]), translate: `${tween(f, [396, 410], [-24, 0])}px 0` }}>
              Squirrel
            </Interactive.Div>
            <Interactive.Div name="Tagline" style={{ fontSize: 46, marginTop: 26, opacity: tween(f, [406, 420], [0, 1]) }}>
              Free and open source, for Windows.
            </Interactive.Div>
            <Interactive.Div name="Address" style={{ fontSize: 36, marginTop: 16, color: C.moss, opacity: tween(f, [414, 428], [0, 1]) }}>
              squirrel.abdullahcxd.org
            </Interactive.Div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
