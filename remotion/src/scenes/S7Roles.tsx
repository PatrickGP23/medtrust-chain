import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Card } from "../components/Kit";
import { C, body, display } from "../theme";

const roles = [
  ["Consumer", "Scan, verify and report from any phone", C.tealBright],
  ["Pharmacist", "Batch detail and regional counterfeit alerts", C.tealBright],
  ["Healthcare pro", "Patient-linked checks and recall reviews", C.amber],
  ["Pharma rep", "Product, batch and supply-chain control", C.amber],
  ["Regulator", "Incident triage, investigation, public alerts", C.alertBright],
  ["Administrator", "Users, permissions, integrations, audit", C.muted],
];

export const S7Roles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: "96px 120px", justifyContent: "center" }}>
        <Eyebrow delay={6}>One platform</Eyebrow>
        <div style={{ height: 26 }} />
        <Headline text="Six roles. One source of truth." delay={18} size={74} maxWidth={1000} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 26,
            marginTop: 62,
          }}
        >
          {roles.map(([name, desc, color], i) => (
            <Card key={name} delay={62 + i * 14} accent={`${color}33`} style={{ padding: 30 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 12, height: 12, borderRadius: 6, background: color as string }} />
                <div style={{ fontFamily: display, fontSize: 32, color: C.cream, fontWeight: 500 }}>{name}</div>
              </div>
              <div style={{ fontFamily: body, fontSize: 21, color: C.muted, marginTop: 14, lineHeight: 1.45 }}>
                {desc}
              </div>
            </Card>
          ))}
        </div>

        <div
          style={{
            marginTop: 46,
            fontFamily: body,
            fontSize: 24,
            color: C.cream,
            opacity: interpolate(frame, [250, 285], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Role-based dashboards, permissions and audit trails — out of the box.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
