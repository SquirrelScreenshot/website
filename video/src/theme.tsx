import { Easing, interpolate } from "remotion";

// Same palette and logo as the app and server.
export const C = {
  pine: "#1f3a2b",
  needle: "#2d5240",
  lichen: "#e4ead4",
  moss: "#a9bb94",
  russet: "#e06c22",
  bark: "#7a3410",
  belly: "#f6e3c0",
  eye: "#161210",
};

export const FONT = `"Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif`;

// The logo as ASCII pixel art; keep in step with squirrel/src/logo.rs.
const MAP = [
  "................",
  ".........DDD....",
  "........DRRRDD..",
  ".......DRRRRRRD.",
  "...DD..DRDDDRRD.",
  "..DRRD.DRD..DRD.",
  ".DRRRRDDD...DRD.",
  ".DKRRRRD...DRRD.",
  ".DRRRRRRD.DRRD..",
  "..DDLRRRRDRRRD..",
  "...DLLRRRRRRD...",
  "...DLLLRRRRD....",
  "...DLLLRRRRD....",
  "..DRLLRRDRRD....",
  "..DDDDDDDDD.....",
  "................",
];
const FILL: Record<string, string> = { R: C.russet, D: C.bark, L: C.belly, K: C.eye };

export const Squirrel: React.FC<{ size: number; tile?: boolean }> = ({ size, tile }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ display: "block" }}>
    {tile ? <rect width="16" height="16" rx="3" fill="#23402f" /> : null}
    <g shapeRendering="crispEdges">
      {MAP.flatMap((row, y) =>
        [...row.matchAll(/([^.])\1*/g)].map((run) => (
          <rect key={`${y}-${run.index}`} x={run.index} y={y} width={run[0].length} height={1} fill={FILL[run[1]]} />
        )),
      )}
    </g>
  </svg>
);

const ease = Easing.bezier(0.16, 1, 0.3, 1);
/** Eased, clamped interpolation between two frames. */
export const tween = (frame: number, [a, b]: [number, number], [from, to]: [number, number], easing = ease) =>
  interpolate(frame, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** The four square handles on a selection, as the app draws them. */
export const Handles: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <>
    {[
      { top: 0, left: 0 },
      { top: 0, left: "100%" },
      { top: "100%", left: 0 },
      { top: "100%", left: "100%" },
    ].map((pos, i) => (
      <div key={i} style={{ position: "absolute", ...pos, width: size, height: size, translate: `-${size / 2 + 1}px -${size / 2 + 1}px`, background: C.russet }} />
    ))}
  </>
);
