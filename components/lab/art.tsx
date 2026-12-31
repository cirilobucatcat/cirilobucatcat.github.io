import { FLASK_INSIDE, ISLAND, LOGO_PATHS, wavePath } from "./paths";

/** The lab's colours for SVG fills. The same values are CSS variables in globals.css. */
export const COLORS = {
    night: "#07070F",
    flaskNight: "#2A0F5C",
    pink: "#FF2E88",
    cyan: "#00E5FF",
    deep: "#00B4E6",
    yellow: "#F7F32E",
    purple: "#B14CFF",
};

type ShapeName = keyof typeof LOGO_PATHS;

/** In drawing order: the intro's pen traces the flask first, then the letters. */
const LOGO_SHAPES: { name: ShapeName; width: number; pen: string }[] = [
    { name: "flask", width: 12, pen: "pen-1" },
    { name: "rim", width: 13, pen: "pen-1" },
    { name: "c", width: 8, pen: "pen-2" },
    { name: "j", width: 8, pen: "pen-3" },
    { name: "l", width: 8, pen: "pen-4" },
    { name: "a", width: 8, pen: "pen-5" },
    { name: "b", width: 8, pen: "pen-6" },
];

/** Neon glow, built from stacked translucent strokes: [width, opacity]. */
const FLASK_GLOW = [[42, 0.03], [36, 0.04], [30, 0.05], [25, 0.07], [20, 0.09], [16, 0.12]];
const LETTER_GLOW = [[32, 0.03], [26, 0.04], [21, 0.06], [16, 0.09], [12, 0.13]];

const FLASK_LIQUID = wavePath({ from: -100, to: 300, y: 144, half: 25, height: 7, bottom: 290 });

/** Shared shapes, rendered once per page. The logo and flask below point at them by id. */
export function LabSprite() {
    return (
        <svg width="0" height="0" className="lab-sprite" aria-hidden="true">
            <defs>
                {LOGO_SHAPES.map(({ name }) => (
                    <path key={name} id={`lab-${name}`} d={LOGO_PATHS[name]} pathLength={100} />
                ))}
                <clipPath id="lab-flask-inside">
                    <path d={FLASK_INSIDE} />
                </clipPath>
            </defs>
        </svg>
    );
}

const FROND = "M0 0C6.2 -11.5 18.8 -11.5 25 6.3C17.5 -1.7 7.5 -1.2 0 0Z";
const FROND_ANGLES = [38, 2, -42];

/** A palm on the flask's own 200 x 200 grid; its trunk stands at (105, 127). */
export function Palm({ trunk, fronds }: { trunk: string; fronds: string }) {
    const side = FROND_ANGLES.map((angle) => <path key={angle} transform={`rotate(${angle})`} d={FROND} />);
    return (
        <>
            <path d="M97 97C103.5 107 104 116 101 127H109C112 114 110 105 102 96Z" fill={trunk} />
            <g transform="translate(100 98)" fill={fronds}>
                {side}
                <g transform="scale(-1 1)">{side}</g>
            </g>
        </>
    );
}

/** The CJ Lab neon sign. With `drawn`, CSS traces it on and fills the flask (the intro). */
export function NeonLogo({ drawn = false, className }: { drawn?: boolean; className?: string }) {
    const dash = drawn ? "100 102" : undefined;
    return (
        <svg viewBox="0 0 606 200" aria-hidden="true" className={className}>
            <g fill="none" stroke={COLORS.yellow} strokeLinecap="round" strokeLinejoin="round">
                {drawn && (
                    <g strokeOpacity="0.12">
                        {LOGO_SHAPES.map(({ name, width }) => (
                            <use key={name} href={`#lab-${name}`} strokeWidth={width} />
                        ))}
                    </g>
                )}
                <g strokeDasharray={dash}>
                    {LOGO_SHAPES.map(({ name, pen }) => (
                        <g key={name} className={drawn ? `pen ${pen}` : undefined}>
                            {(name === "flask" || name === "rim" ? FLASK_GLOW : LETTER_GLOW).map(([width, opacity]) => (
                                <use key={width} href={`#lab-${name}`} strokeWidth={width} strokeOpacity={opacity} />
                            ))}
                        </g>
                    ))}
                </g>
            </g>
            <g clipPath="url(#lab-flask-inside)">
                <circle className="fill-sun" cx="100" cy="53" r="8" fill={COLORS.pink} />
                <path className="fill-sand" d={ISLAND} fill={COLORS.pink} />
                <g className="fill-palm">
                    <Palm trunk={COLORS.yellow} fronds={COLORS.purple} />
                </g>
                <g className="fill-sea">
                    <path className="fill-wave" d={FLASK_LIQUID} fill={COLORS.cyan} />
                </g>
            </g>
            <g fill="none" stroke={COLORS.yellow} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}>
                {LOGO_SHAPES.map(({ name, width, pen }) => (
                    <use key={name} href={`#lab-${name}`} strokeWidth={width} className={drawn ? `pen ${pen}` : undefined} />
                ))}
            </g>
        </svg>
    );
}

/** The floating flask on its 200 x 200 grid. `tilt` is how far its parent leans it, so the liquid can stay level. */
export function Flask({ tilt = 0 }: { tilt?: number }) {
    return (
        <>
            <g clipPath="url(#lab-flask-inside)">
                <rect width="200" height="200" fill={COLORS.flaskNight} />
                <circle cx="100" cy="56" r="9" fill={COLORS.yellow} />
                <path d={ISLAND} fill={COLORS.pink} />
                <Palm trunk={COLORS.yellow} fronds={COLORS.purple} />
                <g transform={`rotate(${-tilt} 100 146)`}>
                    <path className="sea-level" d={FLASK_LIQUID} fill={COLORS.cyan} />
                </g>
            </g>
            <g fill="none" stroke={COLORS.night} strokeLinecap="round" strokeLinejoin="round">
                <use href="#lab-flask" strokeWidth="10" />
                <use href="#lab-rim" strokeWidth="11" />
            </g>
        </>
    );
}

const EDGE = wavePath({ from: 0, to: 4200, y: 24, half: 100, height: 30, bottom: 60 });

/** The wavy top edge of a colour field: `from` is the field above, `to` the field below. */
export function WaveEdge({ from, to, drift = false }: { from: string; to: string; drift?: boolean }) {
    return (
        <div aria-hidden="true" className="wave-edge" style={{ background: from }}>
            <svg width="4200" height="60" viewBox="0 0 4200 60" className={drift ? "drift" : undefined}>
                <path d={EDGE} fill={to} />
            </svg>
        </div>
    );
}

/** The pink island: the projects' sea ends here and the experience section starts on its shore. */
export function IslandShore() {
    return (
        <div aria-hidden="true" className="island-shore">
            <svg viewBox="0 0 1280 400">
                <g transform="translate(355 -292) scale(4.3)">
                    <Palm trunk={COLORS.night} fronds={COLORS.purple} />
                </g>
                <path d="M-60 400C180 270 480 240 700 240S1130 270 1340 400Z" fill={COLORS.pink} />
            </svg>
        </div>
    );
}
