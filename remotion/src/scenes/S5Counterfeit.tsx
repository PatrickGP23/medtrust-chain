import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Card, Label } from "../components/Kit";
import { C, body, display } from "../theme";

const steps = [
  ["01", "Flagged instantly", "Consumer or pharmacist reports in-app"],
  ["02", "Reference issued", "#MED-2025-4821 created and tracked"],
  ["03", "Regulator alerted", "Case lands on the incident board"],
];

export const S5Counterfeit: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = Math.max(0, Math.sin(frame / 6)) * interpolate(frame, [0, 60, 110], [0.22, 0.14, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Backdrop tint={C.alertBright} />
      <AbsoluteFill style={{ background: C.alert, opacity: flash }} />
      <AbsoluteFill style={{ padding: "110px 120px", justifyContent: "center" }}>
        <Eyebrow delay={4} color={C.alertBright}>
          When something is wrong
        </Eyebrow>
        <div style={{ height: 30 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 24,
              background: `${C.alert}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: display,
              fontSize: 58,
              fontWeight: 700,
              color: C.cream,
              opacity: interpolate(frame, [16, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              transform: `rotate(${interpolate(frame, [16, 46], [-14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg)`,
              boxShadow: `0 0 60px ${C.alert}88`,
            }}
          >
            !
          </div>
          <Headline text="Counterfeit detected." delay={26} size={94} maxWidth={900} />
        </div>
        <div style={{ height: 24 }} />
        <div style={{ maxWidth: 900, opacity: interpolate(frame, [70, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), fontFamily: body, fontSize: 30, color: C.muted, lineHeight: 1.5 }}>
          One tap turns a suspicion into an auditable regulatory case.
        </div>

        <div style={{ display: "flex", gap: 26, marginTop: 66 }}>
          {steps.map(([n, t, d], i) => (
            <Card key={n} delay={110 + i * 22} style={{ flex: 1 }} accent="rgba(255,255,255,0.12)">
              <div style={{ fontFamily: display, fontSize: 30, fontWeight: 700, color: C.alertBright }}>{n}</div>
              <div style={{ fontFamily: display, fontSize: 30, color: C.cream, marginTop: 14, fontWeight: 500 }}>{t}</div>
              <div style={{ fontFamily: body, fontSize: 20, color: C.muted, marginTop: 10, lineHeight: 1.4 }}>{d}</div>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: 40, opacity: interpolate(frame, [230, 260], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <Label size={18}>Average time from report to regulator: under 60 seconds</Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
