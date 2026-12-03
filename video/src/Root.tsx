import { Composition, Folder, Still } from "remotion";
import { BotBanner, BotIcon } from "./Brand";
import { Showcase } from "./Showcase";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Showcase" component={Showcase} durationInFrames={465} width={1920} height={1080} fps={30} />
    <Folder name="Discord-bot">
      <Still id="BotIcon" component={BotIcon} width={1024} height={1024} />
      <Still id="BotBanner" component={BotBanner} width={680} height={240} />
    </Folder>
  </>
);
