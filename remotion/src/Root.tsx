import React from "react";
import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";
import { PrototypeVideo } from "./PrototypeVideo";
import { TOTAL_SECONDS, FPS } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="main"
      component={MainVideo}
      durationInFrames={2700}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="prototype"
      component={PrototypeVideo}
      durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
