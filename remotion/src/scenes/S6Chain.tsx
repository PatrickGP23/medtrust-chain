import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Label } from "../components/Kit";
import { C, body, display } from "../theme";

const nodes = [
  ["Manufactured", "GSK AU · Melbourne", "0x9f3a…c21b"],
  ["Distributed", "MedLogix · Sydney", "0x41ee…7d90"],
  ["Warehoused", "QLD Regional Hub", "0xa8c2…1f4e"],
  ["Dispensed", "Brisbane Pharmacy", "0x77bd…5a03"],
];

export const S6Chain: React.FC = () => {
  const frame = useCurrentFrame();
  const line = interpolate(frame, [50, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 2),
  });

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ padding: "110px 120px", justifyContent: "center" }}>
        <Eyebrow delay={6}>Full chain of custody</Eyebrow>
        <div style={{ height: 28 }} />
        <Headline text="Every hand the medicine passed through." delay={20} size={74} maxWidth={1100} />

        <div style={{ position: "relative", marginTop: 110, height: 260 }}>
          <div
            style={{
              position: "absolute",
              top: 34,
              left: 40,
              right: 40,
              height: 4,
              background: "rgba(255,255,255,0.12)",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 34,
              left: 40,
              width: `calc((100% - 80px) * ${line})`,
              height: 4,
              background: `linear-gradient(90deg, ${C.brand}, ${C.tealBright})`,
              borderRadius: 2,
              boxShadow: `0 0 18px ${C.tealBright}88`,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            {nodes.map(([t, loc, hash], i) => {
              const active = line > i / (nodes.length - 0.6);
              const o = interpolate(frame - (60 + i * 42), [0, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div key={t} style={{ width: 300, textAlign: "center", opacity: o }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      margin: "20px auto 0",
                      background: active ? C.tealBright : "rgba(255,255,255,0.2)",
                      boxShadow: active ? `0 0 26px ${C.tealBright}` : "none",
                      border: `4px solid ${C.navy}`,
                    }}
                  />
                  <div style={{ fontFamily: display, fontSize: 30, color: C.cream, marginTop: 22, fontWeight: 500 }}>{t}</div>
                  <div style={{ fontFamily: body, fontSize: 20, color: C.muted, marginTop: 8 }}>{loc}</div>
                  <div
                    style={{
                      fontFamily: body,
                      fontSize: 17,
                      color: C.tealBright,
                      marginTop: 14,
                      letterSpacing: 1,
                      opacity: active ? 1 : 0.25,
                    }}
                  >
                    {hash}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 30, opacity: interpolate(frame, [240, 275], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <Label size={18}>Immutable · timestamped · location precision at city level only</Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
