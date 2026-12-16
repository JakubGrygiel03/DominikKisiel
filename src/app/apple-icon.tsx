import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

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
          background: "#181510",
          border: "6px solid #C8A878",
          color: "#FAF3E5",
          fontSize: 78,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 600,
          letterSpacing: "0.04em",
        }}
      >
        DK
      </div>
    ),
    { ...size },
  );
}
