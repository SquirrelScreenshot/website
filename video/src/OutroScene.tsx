import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { C, FONT, Handles, Squirrel, tween } from "./theme";

export const OutroScene: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = tween(f, [4, 26], [100, 0]); // the marquee draws from its top-left corner, like a drag

  return (
    <AbsoluteFill style={{ background: C.pine, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 110, fontFamily: FONT }}>
      <div style={{ position: "relative", width: 380, height: 380, border: `3px solid ${C.russet}`, clipPath: `inset(-12px ${reveal}% ${reveal}% -12px)` }}>
        <Squirrel size={374} />
        <Handles size={16} />
      </div>
      <div style={{ color: C.lichen }}>
        <Interactive.Div name="Name" style={{ fontSize: 150, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, opacity: tween(f, [16, 30], [0, 1]), translate: `${tween(f, [16, 30], [-24, 0])}px 0` }}>
          Squirrel
        </Interactive.Div>
        <Interactive.Div name="Tagline" style={{ fontSize: 46, marginTop: 26, opacity: tween(f, [26, 40], [0, 1]) }}>
          Free, open source, and yours to host.
        </Interactive.Div>
        <Interactive.Div name="Address" style={{ fontSize: 34, marginTop: 18, color: C.moss, opacity: tween(f, [34, 48], [0, 1]) }}>
          github.com/SquirrelScreenshot
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
