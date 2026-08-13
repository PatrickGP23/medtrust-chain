import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { C, bgGradient } from "../theme";

export const Backdrop: React.FC<{ tint?: string; grid?: boolean }> = ({
  tint = C.tealBright,
  grid = true,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 40;
  const drift2 = Math.cos(frame / 120) * 60;

  return (
    <AbsoluteFill style={{ background: bgGradient, overflow: "hidden" }}>
      {grid ? (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
            transform: `translate(${drift / 6}px, ${drift2 / 8}px)`,
            opacity: 0.5,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          left: -300 + drift,
          top: -420 + drift2,
          background: `radial-gradient(circle, ${tint}33 0%, transparent 65%)`,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          right: -280 - drift,
          bottom: -380 - drift2,
          background: `radial-gradient(circle, ${C.brand}55 0%, transparent 65%)`,
          filter: "blur(20px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, transparent 40%, rgba(0,0,0,0.45) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      boxShadow: "inset 0 0 260px rgba(0,0,0,0.55)",
    }}
  />
);

export const useReveal = (frame: number, delay: number, dur = 24) =>
  interpolate(frame - delay, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
