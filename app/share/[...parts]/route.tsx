import { ImageResponse } from "next/og";
import { getSharePage, shareImageSize } from "../../../lib/shareMetadata";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ parts: string[] }> },
) {
  const { parts } = await params;
  const page = await getSharePage(parts);
  if (!page) return new Response("Not found", { status: 404 });

  const heading =
    parts[0] === "home" ? "Backend Engineer" : page.title.split(" | ")[0];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f6f8fc",
        color: "#182237",
        padding: "64px 78px",
        borderTop: "14px solid #174bc2",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          borderBottom: "2px solid #dce3ee",
          paddingBottom: 22,
          fontSize: 24,
          fontWeight: 700,
        }}
      >
        <span>Artyom Saakyants</span>
        <span style={{ color: "#174bc2" }}>{page.label}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          gap: 25,
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: heading.length > 39 ? 65 : 86,
            lineHeight: 1.08,
          }}
        >
          {heading}
        </div>
        <div
          style={{
            fontSize: 31,
            lineHeight: 1.35,
            color: "#4e5e75",
            maxWidth: 950,
          }}
        >
          {page.description}
        </div>
      </div>
    </div>,
    shareImageSize,
  );
}
