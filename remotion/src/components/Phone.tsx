import React from "react";
import { C, body, display } from "../theme";

export const Phone: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  scale?: number;
}> = ({ children, style, scale = 1 }) => (
  <div
    style={{
      width: 375,
      height: 780,
      borderRadius: 52,
      background: "#05090F",
      padding: 12,
      boxShadow: "0 50px 110px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.10)",
      transform: `scale(${scale})`,
      ...style,
    }}
  >
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 42,
        background: C.cream,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          width: 108,
          height: 30,
          borderRadius: 18,
          background: "#05090F",
          zIndex: 5,
        }}
      />
      {children}
      <div
        style={{
          position: "absolute",
          bottom: 9,
          left: "50%",
          transform: "translateX(-50%)",
          width: 120,
          height: 5,
          borderRadius: 3,
          background: "rgba(0,0,0,0.35)",
          zIndex: 5,
        }}
      />
    </div>
  </div>
);

export const PhoneHeader: React.FC<{ title: string; tint?: string }> = ({
  title,
  tint = C.brand,
}) => (
  <div
    style={{
      paddingTop: 54,
      paddingBottom: 18,
      paddingLeft: 22,
      background: tint,
      color: C.cream,
      fontFamily: display,
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: -0.3,
    }}
  >
    {title}
  </div>
);

export const Row: React.FC<{
  label: string;
  value: string;
  valueColor?: string;
}> = ({ label, value, valueColor = "#10233A" }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "11px 0",
      borderBottom: "1px solid rgba(16,35,58,0.09)",
      fontFamily: body,
      fontSize: 15,
    }}
  >
    <span style={{ color: "#66788C" }}>{label}</span>
    <span style={{ color: valueColor, fontWeight: 600 }}>{value}</span>
  </div>
);
