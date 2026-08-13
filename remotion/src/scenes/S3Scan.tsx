import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Eyebrow, Headline, Sub } from "../components/Kit";
import { Phone, PhoneHeader } from "../components/Phone";
import { C, body, display } from "../theme";

export const S3Scan: React.FC = () => {
  const frame = useCurrentFrame();
  const phoneIn = interpolate(frame, [10, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const laser = interpolate(frame % 70, [0, 70], [0, 1]);
  const locked = frame > 200;
  const pulse = 1 + Math.sin(frame / 9) * 0.02;

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 120px" }}>
        <div style={{ flex: 1 }}>
          <Eyebrow delay={8}>Step one</Eyebrow>
          <div style={{ height: 30 }} />
          <Headline text="Scan the pack. Get an answer in seconds." delay={24} size={76} maxWidth={620} />
          <div style={{ height: 30 }} />
          <Sub delay={70} width={600}>
            Any barcode, any pharmacy, any phone. MedAuth checks the batch against an
            immutable blockchain ledger — no expertise required.
          </Sub>
        </div>
        <div
          style={{
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 70}px) rotate(${(1 - phoneIn) * 4}deg)`,
            marginRight: 60,
          }}
        >
          <Phone scale={0.95}>
            <PhoneHeader title="Scan & Verify" />
            <div style={{ padding: 20 }}>
              <div
                style={{
                  position: "relative",
                  height: 300,
                  borderRadius: 20,
                  background: "#10233A",
                  overflow: "hidden",
                  border: `2px solid ${locked ? C.teal : "rgba(255,255,255,0.18)"}`,
                  transform: `scale(${locked ? pulse : 1})`,
                }}
              >
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  {Array.from({ length: 26 }).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: (i % 4) + 2,
                        height: 130,
                        background: "rgba(255,255,255,0.82)",
                      }}
                    />
                  ))}
                </div>
                {!locked ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: `${laser * 100}%`,
                      height: 3,
                      background: C.tealBright,
                      boxShadow: `0 0 22px ${C.tealBright}`,
                    }}
                  />
                ) : null}
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    left: 14,
                    fontFamily: body,
                    fontSize: 13,
                    color: locked ? C.tealBright : "rgba(255,255,255,0.6)",
                    letterSpacing: 1.4,
                  }}
                >
                  {locked ? "BARCODE LOCKED" : "SCANNING…"}
                </div>
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontFamily: display,
                  fontWeight: 700,
                  fontSize: 19,
                  color: "#10233A",
                }}
              >
                9 3 1 2 4 5 0 8 7 7 1 2
              </div>
              <div
                style={{
                  marginTop: 22,
                  height: 52,
                  borderRadius: 14,
                  background: locked ? C.teal : C.brand,
                  color: C.cream,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: body,
                  fontWeight: 600,
                  fontSize: 17,
                }}
              >
                {locked ? "Verifying on ledger…" : "Verify medication"}
              </div>
            </div>
          </Phone>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
