import { ImageResponse } from "next/og";
import { metaData } from "app/config";

export function GET(request: Request) {
  const title = new URL(request.url).searchParams.get("title");
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#faf8f1",
          color: "#24251f",
          width: "100%",
          height: "100%",
          padding: 84,
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}>
          <span
            style={{
              background: "#f6a441",
              borderRadius: 24,
              width: 38,
              height: 38,
              marginRight: 18,
            }}
          />
          {metaData.name}
        </div>
        <div style={{ fontSize: title ? 65 : 72, letterSpacing: -4, lineHeight: 1.06 }}>
          {title ||
            "I studied mechanical engineering, built conversational AI, then gave it four legs."}
        </div>
        <div style={{ fontSize: 32, color: "#a64b0e" }}>Physical AI · Human-Robot Interaction</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
