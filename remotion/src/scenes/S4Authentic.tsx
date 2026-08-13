import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Shield, Label, Card } from "../components/Kit";
import { C, body, display } from "../theme";

export const S4Authentic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [8, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const burst = spring({ frame: frame - 44, fps, config: { damping: 9 }, durationInFrames: 40 });
  const word = spring({ frame: frame - 58, fps, config: { damping: 200 }, durationInFrames: 28 });

  return (
    <AbsoluteFill>
      <Backdrop tint={C.tealBright} grid={false} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        {[0, 1, 2].map((i) => {
          const r = interpolate(burst, [0, 1], [90, 420 + i * 150]);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: r,
                height: r,
                borderRadius: "50%",
                border: `2px solid ${C.tealBright}`,
                opacity: (1 - burst) * 0.45,
              }}
            />
          );
        })}
        <div style={{ filter: `drop-shadow(0 0 40px ${C.tealBright}66)` }}>
          <Shield size={190} progress={p} />
        </div>
        <div
          style={{
            marginTop: 34,
            fontFamily: display,
            fontWeight: 700,
            fontSize: 104,
            letterSpacing: -2,
            color: C.cream,
            opacity: word,
            transform: `scale(${0.9 + word * 0.1})`,
          }}
        >
          AUTHENTIC
        </div>
        <div style={{ marginTop: 14, opacity: word }}>
          <Label size={20} color={C.tealBright}>
            Verified against manufacturer ledger
          </Label>
        </div>

        <div style={{ display: "flex", gap: 22, marginTop: 58 }}>
          {[
            ["Product", "Amoxil 500mg"],
            ["Batch", "AMX-2024-8841"],
            ["Manufacturer", "Verified · GSK AU"],
            ["Ledger block", "#4,182,993"],
          ].map(([k, v], i) => (
            <Card key={k} delay={90 + i * 10} accent={`${C.tealBright}33`} style={{ padding: "20px 26px" }}>
              <Label size={15}>{k}</Label>
              <div style={{ fontFamily: body, fontSize: 24, color: C.cream, marginTop: 8, fontWeight: 600 }}>
                {v}
              </div>
            </Card>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
