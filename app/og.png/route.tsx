import { ImageResponse } from "next/og";
import { COLORS, Flask, LabSprite, Palm } from "@/components/lab/art";
import { wavePath } from "@/components/lab/paths";
import { SITE } from "@/lib/site";

// A route handler rather than opengraph-image.tsx: the static export writes this out as a real
// og.png, so GitHub Pages serves it as image/png instead of an extensionless octet-stream.
export const dynamic = "force-static";

const TILT = 14;

/** M PLUS Rounded 1c for the image, cut to its text. Falls back to the built-in font if Google Fonts is unreachable at build time. */
async function loadFont(weight: 500 | 800) {
    try {
        const text = encodeURIComponent(SITE.name + SITE.role);
        const css = await fetch(`https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@${weight}&text=${text}`).then((res) => res.text());
        const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
        if (!url) return null;
        const data = await fetch(url).then((res) => res.arrayBuffer());
        return { name: "M PLUS Rounded 1c", data, weight, style: "normal" as const };
    } catch {
        return null;
    }
}

/** The hero's sea, as one self-contained SVG image. */
async function drawScene() {
    const { renderToStaticMarkup } = await import("react-dom/server");
    const markup = renderToStaticMarkup(
        <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
            <LabSprite />
            <rect width="1200" height="630" fill={COLORS.pink} />
            <circle cx="600" cy="520" r="215" fill={COLORS.yellow} />
            <path d={wavePath({ from: -40, to: 1360, y: 520, half: 80, height: 24, bottom: 640 })} fill={COLORS.deep} />
            <path d="M-60 640C0 560 90 520 150 520S310 570 360 640Z" fill={COLORS.night} />
            <path d="M850 640C900 570 990 535 1060 535S1220 570 1260 640Z" fill={COLORS.night} />
            <g transform="translate(125 530) scale(5.6) translate(-105 -127)">
                <Palm trunk={COLORS.night} fronds={COLORS.night} />
            </g>
            <g transform="translate(1085 545) scale(-4.9 4.9) translate(-105 -127)">
                <Palm trunk={COLORS.night} fronds={COLORS.night} />
            </g>
            <g transform={`translate(600 462) rotate(${TILT}) scale(1.65) translate(-100 -112)`}>
                <Flask tilt={TILT} />
            </g>
            <path d={wavePath({ from: -100, to: 1360, y: 588, half: 80, height: 26, bottom: 640 })} fill={COLORS.cyan} />
        </svg>,
    );
    return `data:image/svg+xml;base64,${Buffer.from(markup).toString("base64")}`;
}

export async function GET() {
    const [scene, ...loaded] = await Promise.all([drawScene(), loadFont(500), loadFont(800)]);
    const fonts = loaded.filter((font) => font !== null);

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    paddingTop: 56,
                    color: COLORS.night,
                    fontFamily: "M PLUS Rounded 1c",
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img src={scene} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
                <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: -2.3, lineHeight: 1.1 }}>{SITE.name}</div>
                <div style={{ display: "flex", marginTop: 6, fontSize: 40, fontWeight: 500 }}>{SITE.role}</div>
            </div>
        ),
        { width: 1200, height: 630, fonts },
    );
}
