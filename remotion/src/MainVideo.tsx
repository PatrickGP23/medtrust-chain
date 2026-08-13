import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { TransitionSeries, springTiming, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { S1Open } from "./scenes/S1Open";
import { S2Problem } from "./scenes/S2Problem";
import { S3Scan } from "./scenes/S3Scan";
import { S4Authentic } from "./scenes/S4Authentic";
import { S5Counterfeit } from "./scenes/S5Counterfeit";
import { S6Chain } from "./scenes/S6Chain";
import { S7Roles } from "./scenes/S7Roles";
import { S8Regulator } from "./scenes/S8Regulator";
import { S9Close } from "./scenes/S9Close";
import { C, display } from "./theme";

const T = 25;
const spr = springTiming({ config: { damping: 200 }, durationInFrames: T });
const lin = linearTiming({ durationInFrames: T });

const Watermark: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = interpolate(
    frame,
    [200, 260, durationInFrames - 320, durationInFrames - 260],
    [0, 0.5, 0.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const p = frame / durationInFrames;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          right: 56,
          bottom: 44,
          fontFamily: display,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: -0.5,
          color: C.cream,
          opacity: o,
        }}
      >
        Med<span style={{ color: C.tealBright }}>Auth</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 4,
          width: `${p * 100}%`,
          background: `linear-gradient(90deg, ${C.brand}, ${C.tealBright})`,
          opacity: 0.7,
        }}
      />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => (
  <AbsoluteFill style={{ background: C.navy }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={300}>
        <S1Open />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={lin} />
      <TransitionSeries.Sequence durationInFrames={320}>
        <S2Problem />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={spr} />
      <TransitionSeries.Sequence durationInFrames={340}>
        <S3Scan />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={lin} />
      <TransitionSeries.Sequence durationInFrames={320}>
        <S4Authentic />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={spr} />
      <TransitionSeries.Sequence durationInFrames={320}>
        <S5Counterfeit />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={spr} />
      <TransitionSeries.Sequence durationInFrames={340}>
        <S6Chain />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={lin} />
      <TransitionSeries.Sequence durationInFrames={340}>
        <S7Roles />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={spr} />
      <TransitionSeries.Sequence durationInFrames={320}>
        <S8Regulator />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={lin} />
      <TransitionSeries.Sequence durationInFrames={300}>
        <S9Close />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Watermark />
  </AbsoluteFill>
);
