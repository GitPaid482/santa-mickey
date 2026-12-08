import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The belt buckle from app/icon.svg, full bleed because iOS rounds the corners itself.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#a3162a",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 62,
            width: 180,
            height: 56,
            background: "#1b1716",
          }}
        />
        <div
          style={{
            width: 104,
            height: 116,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "19px solid #dba844",
            borderRadius: 24,
            background: "#1b1716",
          }}
        >
          <div style={{ width: 44, height: 18, borderRadius: 9, background: "#dba844" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
