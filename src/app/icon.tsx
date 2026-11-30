import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 16,
        background: "linear-gradient(135deg, #080F1E 0%, #2563EB 55%, #8B5CF6 100%)",
        color: "#F8FAFC",
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: "-0.04em",
      }}
    >
      SK
    </div>,
    {
      ...size,
    }
  );
}
