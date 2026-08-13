import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Backdrop } from "./components/Backdrop";
import { C, body, display } from "./theme";
import { FPS, SEGMENTS, type Seg } from "./timeline";

const Shot: React.FC<{ src: string; index: number; count: number; segFrames: number }> = ({
  src,
  index,
  count,
  segFrames,
}) => {
  const frame = useCurrentFrame();
  const slot = segFrames / count;
  const localStart = slot * index;
  const t = frame - localStart;
  const fadeIn = interpolate(t, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut =
    index === count - 1
      ? 1
      : interpolate(t, [slot - 14, slot + 4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  if (opacity <= 0.001) return null;
  const rise = interpolate(t, [0, 26], [26, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const drift = Math.sin((frame + index * 40) / 70) * 7;

  return (
    <Img
      src={staticFile(`shots/${src}`)}
      style={{
        position: "absolute",
        height: 900,
        opacity,
        transform: `translateY(${rise + drift}px)`,
        filter: "drop-shadow(0 50px 90px rgba(0,0,0,0.55))",
      }}
    />
  );
};

const Scene: React.FC<{ seg: Seg; frames: number }> = ({ seg, frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const x = interpolate(enter, [0, 1], [-70, 0]);
  const tint = seg.tint ?? C.tealBright;
  const out = interpolate(frame, [frames - 12, frames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Backdrop tint={tint} />
      <AbsoluteFill
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: "0 175px 0 130px",
          gap: 90,
        }}
      >
        <div style={{ flex: 1, transform: `translateX(${x}px)`, opacity: enter }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "8px 18px",
              borderRadius: 999,
              border: `1px solid ${tint}66`,
              background: `${tint}1A`,
              color: tint,
              fontFamily: body,
              fontSize: 20,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            MedAuth · WISSEN Group
          </div>
          <h1
            style={{
              fontFamily: display,
              fontWeight: 700,
              fontSize: seg.title.length > 26 ? 74 : 92,
              lineHeight: 1.05,
              color: C.cream,
              margin: 0,
              whiteSpace: "pre-line",
            }}
          >
            {seg.title}
          </h1>
          <div style={{ height: 6, width: 120, background: tint, borderRadius: 4, margin: "34px 0" }} />
          {seg.bullets.map((b, i) => {
            const bs = spring({ frame: frame - 12 - i * 8, fps, config: { damping: 200 } });
            return (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 20,
                  opacity: bs,
                  transform: `translateY(${interpolate(bs, [0, 1], [18, 0])}px)`,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 999, background: tint }} />
                <span style={{ fontFamily: body, fontSize: 32, color: "#C9D8E6" }}>{b}</span>
              </div>
            );
          })}
        </div>
        <div
          style={{
            width: 560,
            height: 980,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {seg.shots.map((s, i) => (
            <Shot key={s} src={s} index={i} count={seg.shots.length} segFrames={frames} />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PrototypeVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Audio src={staticFile("audio/narration.mp3")} />
      {SEGMENTS.map((seg) => {
        const from = Math.round(seg.start * FPS) - 12;
        const frames = Math.round(seg.dur * FPS) + 12;
        return (
          <Sequence key={seg.name} from={Math.max(0, from)} durationInFrames={frames + 14}>
            <Scene seg={seg} frames={frames + 14} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
