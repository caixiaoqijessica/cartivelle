import { ImageResponse } from "next/og";

/** Share images (Open Graph / social cards) are drawn as the back of a postcard. */
export const OG_SIZE = { width: 1200, height: 630 };

const PAPER = "#f6efe0";
const NOTE = "#fbf7ec";
const INK = "#1f1d1a";
const MUTED = "#625b50";
const BORDER = "#ddd0b6";
const ACCENT = "#c17f59";
const ACCENT_DEEP = "#9c5a37";

type FontStyle = "normal" | "italic";
interface LoadedFont {
  name: string;
  data: ArrayBuffer;
  style: FontStyle;
  weight: 400 | 500;
}

const fontCache = new Map<string, Promise<LoadedFont | null>>();

/**
 * Loads a Google Font as TrueType (the format the image renderer reads).
 * Returns null when offline, so the card still renders in the default font.
 */
function loadFont(
  name: string,
  query: string,
  style: FontStyle = "normal",
  weight: 400 | 500 = 400,
): Promise<LoadedFont | null> {
  const cached = fontCache.get(query);
  if (cached) return cached;
  const promise = (async () => {
    try {
      const css = await (
        await fetch(`https://fonts.googleapis.com/css2?family=${query}`)
      ).text();
      const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
      if (!src) return null;
      const res = await fetch(src);
      if (!res.ok) return null;
      return { name, data: await res.arrayBuffer(), style, weight };
    } catch {
      return null;
    }
  })();
  fontCache.set(query, promise);
  return promise;
}

async function postcardFonts(): Promise<LoadedFont[]> {
  const fonts = await Promise.all([
    loadFont("Parisienne", "Parisienne"),
    loadFont("Cormorant", "Cormorant+Garamond:ital,wght@1,500", "italic", 500),
    loadFont("DM Mono", "DM+Mono"),
  ]);
  return fonts.filter((f): f is LoadedFont => f !== null);
}

interface PostcardProps {
  /** Small caps line at the top, e.g. "CARTIVELLE · TRAVEL JOURNAL". */
  kicker: string;
  /** The big handwritten title: a city name or the site name. */
  title: string;
  /** One italic line under the title. */
  subtitle: string;
  /** Mono line at the bottom left, e.g. coordinates. */
  footer: string;
  /** The letter in the stamp. */
  stampLetter: string;
  /** Text inside the postmark ring. */
  postmark: string;
}

export async function renderPostcard({
  kicker,
  title,
  subtitle,
  footer,
  stampLetter,
  postmark,
}: PostcardProps): Promise<ImageResponse> {
  const fonts = await postcardFonts();
  const titleSize = title.length > 12 ? 104 : title.length > 8 ? 124 : 148;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: PAPER,
          fontFamily: "DM Mono",
          color: INK,
        }}
      >
        {/* Soft watercolour washes behind the card. */}
        <div
          style={{
            position: "absolute",
            left: -160,
            top: -200,
            width: 720,
            height: 560,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(193,127,89,0.22), rgba(193,127,89,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -260,
            width: 760,
            height: 620,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(120,150,160,0.20), rgba(120,150,160,0) 70%)",
          }}
        />

        {/* The postcard. */}
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 36,
            right: 36,
            bottom: 36,
            display: "flex",
            backgroundColor: NOTE,
            border: `2px solid ${BORDER}`,
            borderRadius: 6,
            boxShadow: "0 18px 40px rgba(31,29,26,0.12)",
          }}
        >
          {/* Message side. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: 700,
              padding: "56px 0 52px 64px",
            }}
          >
            <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, color: ACCENT_DEEP }}>
              {kicker}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Parisienne",
                  fontSize: titleSize,
                  lineHeight: 1.1,
                  color: INK,
                }}
              >
                {title}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 8,
                  fontFamily: "Cormorant",
                  fontStyle: "italic",
                  fontSize: 44,
                  color: MUTED,
                }}
              >
                {subtitle}
              </div>
            </div>
            <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: MUTED }}>
              {footer}
            </div>
          </div>

          {/* Divider down the middle, as on the back of a real postcard. */}
          <div style={{ display: "flex", width: 2, margin: "56px 0", backgroundColor: BORDER }} />

          {/* Address side: stamp, postmark and the address lines. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              position: "relative",
              padding: "48px 52px 52px 48px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  display: "flex",
                  padding: 8,
                  backgroundColor: "#fffdf7",
                  border: `3px dashed ${BORDER}`,
                  transform: "rotate(3deg)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: 132,
                    height: 160,
                    padding: "10px 0 12px",
                    backgroundColor: ACCENT,
                    color: NOTE,
                  }}
                >
                  <div style={{ display: "flex", fontSize: 16, letterSpacing: 3 }}>AIR MAIL</div>
                  <div style={{ display: "flex", fontFamily: "Parisienne", fontSize: 92, lineHeight: 1 }}>
                    {stampLetter}
                  </div>
                  <div style={{ display: "flex", fontSize: 14, letterSpacing: 2 }}>CARTIVELLE</div>
                </div>
              </div>
            </div>

            {/* Postmark ring with wavy cancellation lines. */}
            <div
              style={{
                position: "absolute",
                top: 92,
                left: 70,
                display: "flex",
                alignItems: "center",
                transform: "rotate(-12deg)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 150,
                  height: 150,
                  borderRadius: 9999,
                  border: `3px solid rgba(156,90,55,0.55)`,
                  color: "rgba(156,90,55,0.75)",
                  fontSize: 15,
                  letterSpacing: 2,
                  textAlign: "center",
                  padding: 14,
                }}
              >
                {postmark}
              </div>
              <svg width="150" height="70" viewBox="0 0 150 70" style={{ marginLeft: 6 }}>
                {[12, 35, 58].map((y) => (
                  <path
                    key={y}
                    d={`M0 ${y} q 12.5 -10 25 0 t 25 0 t 25 0 t 25 0 t 25 0 t 25 0`}
                    fill="none"
                    stroke="rgba(156,90,55,0.5)"
                    strokeWidth="3"
                  />
                ))}
              </svg>
            </div>

            {/* Address lines with the greeting written across them. */}
            <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: 40 }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Parisienne",
                  fontSize: 46,
                  color: ACCENT_DEEP,
                  borderBottom: `2px solid ${BORDER}`,
                  paddingBottom: 4,
                }}
              >
                wish you were here
              </div>
              <div style={{ display: "flex", height: 2, backgroundColor: BORDER }} />
              <div style={{ display: "flex", height: 2, backgroundColor: BORDER }} />
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
