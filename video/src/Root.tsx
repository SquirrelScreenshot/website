import { Composition, Folder } from "remotion";
import { CaptureScene } from "./CaptureScene";
import { OutroScene } from "./OutroScene";
import { ShareScene } from "./ShareScene";
import { Showcase } from "./Showcase";

const size = { width: 1920, height: 1080, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Showcase-Scenes">
      <Composition id="Capture" component={CaptureScene} durationInFrames={195} {...size} />
      <Composition id="Share" component={ShareScene} durationInFrames={165} {...size} />
      <Composition id="Outro" component={OutroScene} durationInFrames={105} {...size} />
    </Folder>
    <Composition id="Showcase" component={Showcase} durationInFrames={465} {...size} />
  </>
);
