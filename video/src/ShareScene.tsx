import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chart, CHART_BOX } from "./Chart";
import { C, FONT, tween } from "./theme";

const LINK = "https://sqrl.abdullahcxd.org/i/dL4Bhi_A8Iyd_-09";

// A plain chat window: the copied link is pasted, sent, and unfurls into a preview of the capture.
export const ShareScene: React.FC = () => {
  const f = useCurrentFrame();
  const enter = tween(f, [0, 14], [0, 1]);
  const pasted = f >= 26;
  const sent = tween(f, [50, 62], [0, 1]);
  const card = tween(f, [70, 86], [0, 1]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #c3d0d6, #8ea2ac)", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 1240, height: 860, background: "#fbfcfc", borderRadius: 18, boxShadow: "0 30px 80px rgba(10,20,30,.35)", overflow: "hidden", fontFamily: FONT, position: "relative", opacity: enter, translate: `0 ${(1 - enter) * 30}px` }}>
        <div style={{ height: 76, borderBottom: "1px solid #e3e7ea", display: "flex", alignItems: "center", padding: "0 36px", fontSize: 30, fontWeight: 650, color: "#1d2329" }}>Team chat</div>

        <div style={{ position: "absolute", left: 36, right: 36, top: 110, fontSize: 30, color: "#39424a", lineHeight: 1.45 }}>
          <div style={{ fontWeight: 650, color: "#1d2329" }}>Sam</div>
          <div>Anyone have the signups chart?</div>
        </div>

        {/* The sent message and its link preview */}
        <div style={{ position: "absolute", left: 36, right: 36, top: 250, opacity: sent, translate: `0 ${(1 - sent) * 40}px`, fontSize: 30, lineHeight: 1.45 }}>
          <div style={{ fontWeight: 650, color: "#1d2329" }}>You</div>
          <div style={{ color: "#2f5f8f", textDecoration: "underline" }}>{LINK}</div>
          <div style={{ marginTop: 18, width: 460, padding: "18px 22px", borderLeft: `6px solid ${C.russet}`, background: "#eef1f3", borderRadius: 8, opacity: card, translate: `0 ${(1 - card) * 16}px` }}>
            <div style={{ fontSize: 24, fontWeight: 650, color: "#1d2329", marginBottom: 12 }}>Squirrel</div>
            {/* The exact area that was selected, scaled down */}
            <div style={{ width: 740 * 0.55, height: 480 * 0.55, overflow: "hidden", borderRadius: 6, background: "#f7f8f9" }}>
              <div style={{ position: "relative", width: 740, height: 480, scale: 0.55, transformOrigin: "0 0" }}>
                <div style={{ position: "absolute", left: -(CHART_BOX.x - 20), top: -(CHART_BOX.y - 20) }}>
                  <Chart />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message box */}
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 30, height: 76, border: "2px solid #d5dbe0", borderRadius: 12, display: "flex", alignItems: "center", padding: "0 24px", fontSize: 28, color: pasted && sent === 0 ? "#1d2329" : "#8a949c" }}>
          {pasted && sent === 0 ? LINK : "Message"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
