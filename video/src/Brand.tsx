import { AbsoluteFill } from "remotion";
import { C, FONT, Squirrel } from "./theme";

/** A selection frame like the app draws: a russet border with square corner handles. */
const Marquee: React.FC<{ size: number; border: number; handle: number; children: React.ReactNode }> = ({ size, border, handle, children }) => (
  <div style={{ position: "relative", width: size, height: size, border: `${border}px solid ${C.russet}`, display: "grid", placeItems: "center" }}>
    {children}
    {[
      { top: 0, left: 0 },
      { top: 0, left: "100%" },
      { top: "100%", left: 0 },
      { top: "100%", left: "100%" },
    ].map((pos, i) => (
      <div key={i} style={{ position: "absolute", ...pos, width: handle, height: handle, translate: `${-handle / 2 - border / 2}px ${-handle / 2 - border / 2}px`, background: C.russet }} />
    ))}
  </div>
);

/** The bot's avatar, 1024×1024. Discord crops avatars to a circle, so everything sits inside it. */
export const BotIcon: React.FC = () => (
  <AbsoluteFill style={{ background: C.pine, justifyContent: "center", alignItems: "center" }}>
    <Marquee size={640} border={14} handle={44}>
      <Squirrel size={512} />
    </Marquee>
  </AbsoluteFill>
);

/** The bot's profile banner, 680×240. Discord puts the avatar over the bottom-left, so that corner stays empty. */
export const BotBanner: React.FC = () => (
  <AbsoluteFill style={{ background: C.pine, fontFamily: FONT }}>
    <div style={{ position: "absolute", left: 36, top: 40 }}>
      <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: C.lichen }}>
        Screenshots,
        <br />
        stashed.
      </div>
      <div style={{ fontSize: 16, color: C.moss, marginTop: 12 }}>squirrel.abdullahcxd.org</div>
    </div>
    <div style={{ position: "absolute", right: 48, top: 38 }}>
      <Marquee size={164} border={4} handle={13}>
        <Squirrel size={132} />
      </Marquee>
    </div>
  </AbsoluteFill>
);
