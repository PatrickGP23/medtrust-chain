import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Shield, Label } from "../components/Kit";
import { C, body, display } from "../theme";

export const S9Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 10, fps, config: { damping: 200 }, durationInFrames: 34 });
  const line = interpolate(frame, [60, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const tag = interpolate(frame, [110, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(frame, [250, 298], [1, 0.6], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Backdrop grid={false} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: out }}>
        <div style={{ opacity: s, transform: `translateY(${(1 - s) * 26}px)`, filter: `drop-shadow(0 0 30px ${C.tealBright}44)` }}>
          <Shield size={96} progress={s} />
        </div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 700,
            fontSize: 92,
            letterSpacing: -3,
            color: C.cream,
            marginTop: 30,
            opacity: s,
          }}
        >
          Med<span style={{ color: C.tealBright }}>Auth</span>
        </div>
        <div
          style={{
            height: 3,
            width: 420 * line,
            background: `linear-gradient(90deg, transparent, ${C.tealBright}, transparent)`,
            marginTop: 26,
          }}
        />
        <div
          style={{
            fontFamily: body,
            fontSize: 38,
            color: C.cream,
            marginTop: 34,
            opacity: tag,
            transform: `translateY(${(1 - tag) * 16}px)`,
            textAlign: "center",
          }}
        >
          Trust every dose.
        </div>
        <div style={{ marginTop: 20, opacity: tag }}>
          <span style={{ fontFamily: body, fontSize: 24, color: C.muted }}>
            Blockchain-backed medication authentication
          </span>
        </div>
        <div style={{ marginTop: 66, opacity: tag * 0.85 }}>
          <Label size={18}>WISSEN Group · medtrust-chain.lovable.app</Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
