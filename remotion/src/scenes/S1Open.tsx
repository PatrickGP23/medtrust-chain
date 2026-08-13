import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Shield, Label } from "../components/Kit";
import { C, display, body } from "../theme";

export const S1Open: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldP = interpolate(frame, [10, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const logo = spring({ frame: frame - 55, fps, config: { damping: 200 }, durationInFrames: 34 });
  const tag = spring({ frame: frame - 90, fps, config: { damping: 200 }, durationInFrames: 30 });
  const lift = interpolate(frame, [60, 300], [0, -26]);
  const sweep = interpolate(frame, [120, 230], [-1, 2], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${lift}px)`,
        }}
      >
        <div style={{ marginBottom: 34, filter: `drop-shadow(0 0 34px ${C.tealBright}55)` }}>
          <Shield size={150} progress={shieldP} />
        </div>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            opacity: logo,
            transform: `translateY(${(1 - logo) * 26}px)`,
          }}
        >
          <div
            style={{
              fontFamily: display,
              fontWeight: 700,
              fontSize: 132,
              letterSpacing: -4,
              color: C.cream,
            }}
          >
            Med<span style={{ color: C.tealBright }}>Auth</span>
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(105deg, transparent 40%, ${C.tealBright}66 50%, transparent 60%)`,
              transform: `translateX(${sweep * 100}%)`,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 26,
            opacity: tag,
            transform: `translateY(${(1 - tag) * 18}px)`,
            fontFamily: body,
            fontSize: 30,
            color: C.muted,
            letterSpacing: 1,
          }}
        >
          Medication authentication, verified on-chain.
        </div>
        <div style={{ marginTop: 60, opacity: tag * 0.9 }}>
          <Label size={18}>A WISSEN Group platform</Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
