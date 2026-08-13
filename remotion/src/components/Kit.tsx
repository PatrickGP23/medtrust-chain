import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { C, display, body } from "../theme";

export const Eyebrow: React.FC<{ children: React.ReactNode; delay?: number; color?: string }> = ({
  children,
  delay = 0,
  color = C.tealBright,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w = interpolate(frame - delay, [0, 30], [0, 56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: o }}>
      <div style={{ width: w, height: 3, background: color, borderRadius: 2 }} />
      <span
        style={{
          fontFamily: body,
          fontSize: 22,
          letterSpacing: 5,
          textTransform: "uppercase",
          color,
          fontWeight: 600,
        }}
      >
        {children}
      </span>
    </div>
  );
};

export const Headline: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  weight?: number;
  maxWidth?: number;
}> = ({ text, delay = 0, size = 92, color = C.cream, weight = 700, maxWidth = 1250 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", maxWidth, gap: `0 ${size * 0.24}px` }}>
      {words.map((w, i) => {
        const s = spring({
          frame: frame - delay - i * 3,
          fps,
          config: { damping: 200 },
          durationInFrames: 30,
        });
        return (
          <span
            key={i}
            style={{
              fontFamily: display,
              fontWeight: weight,
              fontSize: size,
              lineHeight: 1.05,
              color,
              display: "inline-block",
              opacity: s,
              transform: `translateY(${(1 - s) * 40}px)`,
              filter: `blur(${(1 - s) * 8}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Sub: React.FC<{ children: React.ReactNode; delay?: number; width?: number }> = ({
  children,
  delay = 0,
  width = 780,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame - delay, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <p
      style={{
        fontFamily: body,
        fontSize: 30,
        lineHeight: 1.5,
        color: C.muted,
        maxWidth: width,
        margin: 0,
        opacity: o,
        transform: `translateY(${(1 - o) * 16}px)`,
      }}
    >
      {children}
    </p>
  );
};

export const Card: React.FC<{
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  accent?: string;
}> = ({ delay = 0, children, style, accent = "rgba(255,255,255,0.10)" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 150 },
    durationInFrames: 34,
  });
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.055)",
        border: `1px solid ${accent}`,
        borderRadius: 26,
        padding: 32,
        backdropFilter: undefined,
        opacity: s,
        transform: `translateY(${(1 - s) * 34}px) scale(${0.96 + s * 0.04})`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.32)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Counter: React.FC<{
  to: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  size?: number;
  color?: string;
}> = ({ to, delay = 0, suffix = "", prefix = "", decimals = 0, size = 96, color = C.cream }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 4),
  });
  return (
    <span
      style={{
        fontFamily: display,
        fontWeight: 700,
        fontSize: size,
        color,
        letterSpacing: -2,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {(to * p).toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const Label: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({
  children,
  size = 20,
  color = C.muted,
}) => (
  <span
    style={{
      fontFamily: body,
      fontSize: size,
      color,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      fontWeight: 500,
    }}
  >
    {children}
  </span>
);

export const Shield: React.FC<{ size?: number; color?: string; progress?: number }> = ({
  size = 120,
  color = C.tealBright,
  progress = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path
      d="M50 6 L88 22 V50 C88 72 71 88 50 95 C29 88 12 72 12 50 V22 Z"
      stroke={color}
      strokeWidth={4}
      strokeLinejoin="round"
      strokeDasharray={340}
      strokeDashoffset={340 * (1 - progress)}
      fill={`${color}18`}
    />
    <path
      d="M33 51 L45 63 L69 38"
      stroke={color}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={70}
      strokeDashoffset={70 * (1 - Math.max(0, (progress - 0.55) / 0.45))}
    />
  </svg>
);
