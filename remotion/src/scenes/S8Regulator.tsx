import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Card, Counter, Label } from "../components/Kit";
import { C, body, display } from "../theme";

const rows = [
  ["#MED-2025-4821", "Amoxil 500mg", "QLD", "Under investigation", C.amber],
  ["#MED-2025-4817", "Panadeine Forte", "NSW", "Alert issued", C.alertBright],
  ["#MED-2025-4802", "Ventolin 100mcg", "VIC", "Resolved", C.tealBright],
];

export const S8Regulator: React.FC = () => {
  const frame = useCurrentFrame();
  const highlight = interpolate(frame, [150, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: "96px 120px", justifyContent: "center" }}>
        <Eyebrow delay={6} color={C.amber}>
          Regulatory oversight
        </Eyebrow>
        <div style={{ height: 26 }} />
        <Headline text="From a single report to a public alert." delay={18} size={70} maxWidth={1150} />

        <div style={{ display: "flex", gap: 22, marginTop: 54 }}>
          {[
            { to: 128, label: "Reports this month" },
            { to: 34, label: "Open investigations" },
            { to: 9, label: "Public alerts live" },
            { to: 96, label: "Cases closed", suffix: "%" },
          ].map((s, i) => (
            <Card key={s.label} delay={54 + i * 12} style={{ flex: 1, padding: 26 }}>
              <Counter to={s.to} delay={70 + i * 12} suffix={s.suffix ?? ""} size={58} />
              <div style={{ marginTop: 8 }}>
                <Label size={16}>{s.label}</Label>
              </div>
            </Card>
          ))}
        </div>

        <Card delay={120} style={{ marginTop: 30, padding: 0, overflow: "hidden" }}>
          {rows.map(([id, med, region, status, color], i) => (
            <div
              key={id as string}
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 1.4fr 0.6fr 1fr",
                alignItems: "center",
                padding: "22px 30px",
                borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                background: i === 0 ? `rgba(224,164,88,${0.14 * highlight})` : "transparent",
                fontFamily: body,
                fontSize: 23,
                color: C.cream,
              }}
            >
              <span style={{ fontFamily: display, fontWeight: 500 }}>{id}</span>
              <span style={{ color: C.muted }}>{med}</span>
              <span style={{ color: C.muted }}>{region}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 10, color: color as string }}>
                <span style={{ width: 10, height: 10, borderRadius: 5, background: color as string }} />
                {status}
              </span>
            </div>
          ))}
        </Card>

        <div
          style={{
            marginTop: 30,
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 12,
            padding: "16px 26px",
            borderRadius: 14,
            background: C.alert,
            color: C.cream,
            fontFamily: body,
            fontWeight: 600,
            fontSize: 22,
            opacity: interpolate(frame, [210, 245], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `scale(${1 + Math.sin(frame / 10) * 0.012})`,
            boxShadow: `0 0 44px ${C.alert}66`,
          }}
        >
          Public alert issued for QLD region
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
