import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Shared renderer for social-share cards (WhatsApp, LinkedIn, X, email previews). */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Synchronous reads with statically-scoped paths: lets Next prerender the cards at
// build time and keeps file tracing limited to these folders.
function loadFonts() {
  const display = readFileSync(
    join(process.cwd(), "node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff"),
  );
  const body = readFileSync(join(process.cwd(), "node_modules/@fontsource/inter/files/inter-latin-600-normal.woff"));
  return [
    { name: "Bricolage", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: body, weight: 600 as const, style: "normal" as const },
  ];
}

function coverDataUrl(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Bad project slug: ${slug}`);
  const buf = readFileSync(join(process.cwd(), "src/assets/projects", slug, "01.jpg"));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

// Company-profile palette (see globals.css).
const NAVY = "#212447";
const AMBER = "#e5b467";

function LogoSvg({ size = 96, color = AMBER }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={(size * 800) / 1570} viewBox="60 125 1570 800">
      <path
        d="M133 527H997M278 200V852M706 200V852M1422 848H1209A212.5 212.5 0 0 1 997 636V412A212.5 212.5 0 0 1 1422 412V527H1560"
        fill="none"
        stroke={color}
        strokeWidth={132}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function renderOgCard({
  title,
  eyebrow,
  meta,
  photo,
}: {
  title: string;
  eyebrow: string;
  meta?: string;
  /** Project slug whose cover photo (01.jpg) fills the left side. */
  photo: string;
}) {
  const fonts = loadFonts();
  const img = coverDataUrl(photo);
  const titleSize = title.length > 40 ? 58 : title.length > 26 ? 68 : 80;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: NAVY, fontFamily: "Inter" }}>
        {/* photo */}
        <div style={{ display: "flex", position: "relative", width: 560, height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
          <img src={img} alt="" width={560} height={630} style={{ objectFit: "cover", width: 560, height: 630 }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              backgroundImage: `linear-gradient(90deg, rgba(33,36,71,0) 55%, ${NAVY} 100%)`,
            }}
          />
        </div>

        {/* text panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "56px 56px 48px 40px",
            color: "white",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <LogoSvg size={110} />
            <div
              style={{
                display: "flex",
                background: AMBER,
                color: NAVY,
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 20,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Bricolage",
                fontSize: titleSize,
                lineHeight: 0.98,
                letterSpacing: -1.5,
              }}
            >
              {title}
            </div>
            {meta && (
              <div style={{ display: "flex", marginTop: 22, fontSize: 26, color: "rgba(255,255,255,0.7)" }}>{meta}</div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span>Herculaneum Construction Co. Ltd</span>
              <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 18, marginTop: 4 }}>
                Est. 2018 · Kampala, Uganda · PPDA registered
              </span>
            </div>
            <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: AMBER }} />
          </div>
        </div>

        {/* caution tape along the bottom */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 16,
            display: "flex",
            backgroundImage: `repeating-linear-gradient(-45deg, ${AMBER} 0 16px, ${NAVY} 16px 32px)`,
          }}
        />
      </div>
    ),
    { ...ogSize, fonts },
  );
}
