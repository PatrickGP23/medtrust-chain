import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Counter, Label, Card } from "../components/Kit";
import { C, body } from "../theme";

const stats = [
  { to: 1, suffix: " in 10", label: "medicines in developing markets are falsified", d: 130 },
  { to: 200, suffix: "B+", prefix: "$", label: "annual global counterfeit drug trade", d: 160 },
  { to: 250, suffix: "K", label: "preventable deaths linked each year", d: 190 },
];

export const S2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame / 7) * interpolate(frame, [100, 150], [0, 1.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Backdrop tint={C.alertBright} />
      <AbsoluteFill style={{ padding: "110px 120px", justifyContent: "center" }}>
        <Eyebrow delay={6} color={C.alertBright}>
          The problem
        </Eyebrow>
        <div style={{ height: 34 }} />
        <div style={{ transform: `translateX(${shake}px)` }}>
          <Headline
            text="A counterfeit pill looks exactly like the real thing."
            delay={20}
            size={84}
            maxWidth={1180}
          />
        </div>
        <div style={{ display: "flex", gap: 30, marginTop: 74 }}>
          {stats.map((s, i) => (
            <Card key={i} delay={s.d - 40} style={{ flex: 1 }} accent={`${C.alertBright}44`}>
              <Counter
                to={s.to}
                delay={s.d}
                suffix={s.suffix}
                prefix={s.prefix}
                size={78}
                color={C.alertBright}
              />
              <div
                style={{
                  fontFamily: body,
                  fontSize: 21,
                  color: C.muted,
                  marginTop: 12,
                  lineHeight: 1.4,
                }}
              >
                {s.label}
              </div>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: 44, opacity: interpolate(frame, [230, 265], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <Label size={19}>Patients, pharmacists and regulators are all guessing</Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
