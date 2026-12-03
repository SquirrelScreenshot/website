import { Series } from "remotion";
import { CaptureScene } from "./CaptureScene";
import { OutroScene } from "./OutroScene";
import { ShareScene } from "./ShareScene";

export const Showcase: React.FC = () => (
  <Series>
    <Series.Sequence name="Capture" durationInFrames={195}>
      <CaptureScene />
    </Series.Sequence>
    <Series.Sequence name="Share" durationInFrames={165}>
      <ShareScene />
    </Series.Sequence>
    <Series.Sequence name="Outro" durationInFrames={105}>
      <OutroScene />
    </Series.Sequence>
  </Series>
);
