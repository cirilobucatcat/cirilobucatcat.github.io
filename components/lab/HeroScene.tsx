"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { COLORS, Flask, Palm } from "./art";
import { wavePath } from "./paths";
import { SITE } from "../../lib/site";

const TILT = 14;
const DIVE_MS = 1100;

const BACK_WAVES = wavePath({ from: -40, to: 2160, y: 775, half: 100, height: 30, bottom: 1000 });
const FRONT_WAVES = wavePath({ from: -120, to: 2080, y: 866, half: 100, height: 34, bottom: 1000 });

type Dive = { matrix: DOMMatrix };

/** A copy of the flask, exactly where it is on screen, that the page zooms into. */
function DiveOverlay({ matrix }: Dive) {
    const zoom = useRef<SVGGElement>(null);
    const dark = useRef<HTMLDivElement>(null);
    const { a, b, c, d, e, f } = matrix;

    useEffect(() => {
        if (!zoom.current || !dark.current) return;
        // Aim at the clear night sky inside the flask, between its moon and its palm.
        const x = a * 100 + c * 76 + e;
        const y = b * 100 + d * 76 + f;
        zoom.current.style.transformBox = "view-box";
        zoom.current.style.transformOrigin = `${x}px ${y}px`;
        const timing = { duration: DIVE_MS, fill: "forwards" } as const;
        const dive = zoom.current.animate(
            [
                { transform: "none", easing: "ease-out" },
                { transform: "scale(.92)", offset: 0.18, easing: "cubic-bezier(.7,0,.9,.4)" },
                { transform: `translate(${window.innerWidth / 2 - x}px, ${window.innerHeight / 2 - y}px) scale(90)` },
            ],
            timing,
        );
        const fade = dark.current.animate([{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], timing);
        dive.onfinish = () => window.location.assign(SITE.github);
        return () => {
            dive.cancel();
            fade.cancel();
        };
    }, [a, b, c, d, e, f]);

    return (
        <div aria-hidden="true" className="dive">
            <svg width="100%" height="100%">
                <g ref={zoom}>
                    <g transform={`matrix(${a} ${b} ${c} ${d} ${e} ${f})`}>
                        <Flask tilt={TILT} />
                    </g>
                </g>
            </svg>
            <div ref={dark} className="dive-dark" />
        </div>
    );
}

/** Sun, sea and the floating flask. Clicking the flask dives into it on the way to GitHub. */
export default function HeroScene() {
    const flask = useRef<SVGGElement>(null);
    const [dive, setDive] = useState<Dive | null>(null);

    // Put the flask back when the visitor returns with the back button, or if GitHub never loads.
    useEffect(() => {
        if (!dive) return;
        const reset = () => setDive(null);
        const timer = setTimeout(reset, DIVE_MS + 5000);
        window.addEventListener("pageshow", reset);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("pageshow", reset);
        };
    }, [dive]);

    function onClick(event: MouseEvent<HTMLAnchorElement>) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const matrix = flask.current?.getScreenCTM();
        if (!matrix) return;
        event.preventDefault();
        if (!dive) setDive({ matrix });
    }

    return (
        <div className="scene">
            <div className="scene-stage">
                <a href={SITE.github} className="scene-flask" aria-label="Open my GitHub" onClick={onClick}>
                    <span className="scene-tag" aria-hidden="true">
                        Open GitHub
                    </span>
                </a>
                <svg aria-hidden="true" viewBox="0 500 1600 440">
                    <circle cx="800" cy="790" r="276" fill={COLORS.yellow} />
                    <path className="drift drift-slow" d={BACK_WAVES} fill={COLORS.deep} />
                    <path d="M-60 1000C0 860 120 800 200 800S400 880 460 1000Z" fill={COLORS.night} />
                    <path d="M1140 1000C1210 880 1330 830 1420 830S1620 880 1680 1000Z" fill={COLORS.night} />
                    <g transform="translate(170 815) scale(8.2) translate(-105 -127)">
                        <Palm trunk={COLORS.night} fronds={COLORS.night} />
                    </g>
                    <g transform="translate(1440 842) scale(-7 7) translate(-105 -127)">
                        <Palm trunk={COLORS.night} fronds={COLORS.night} />
                    </g>
                    <g className="flask-pop" style={dive ? { visibility: "hidden" } : undefined}>
                        <g className="heave">
                            <g className="roll">
                                <g ref={flask} transform={`translate(800 703) rotate(${TILT}) scale(2.15) translate(-100 -112)`}>
                                    <Flask tilt={TILT} />
                                </g>
                            </g>
                        </g>
                    </g>
                    <path className="drift" d={FRONT_WAVES} fill={COLORS.cyan} />
                    <path
                        className="heave"
                        d="M548 896H628M584 914H678M940 898H1060M912 916H972"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="7"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            {dive && createPortal(<DiveOverlay matrix={dive.matrix} />, document.body)}
        </div>
    );
}
