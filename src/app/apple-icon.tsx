import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone / iPad: the lozenge-A monogram on navy velvet. */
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
          background: "radial-gradient(120% 90% at 20% 0%, #5a4034 0%, #2e211b 55%, #1c1411 100%)",
        }}
      >
        <svg width="96" height="120" viewBox="-8 0 88 104" fill="#E8DBC6">
          <polygon points="0,100 2.5,100 37,0 34.5,0" />
          <polygon points="33,0 38,0 72,100 62,100" />
          <rect x="-6" y="97" width="16" height="3" />
          <rect x="55" y="97" width="24" height="3" />
          <polygon points="36,56 42,62 36,68 30,62" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
