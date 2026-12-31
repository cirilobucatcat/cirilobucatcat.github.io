"use client";

import { useCallback, useEffect } from "react";
import { COLORS, NeonLogo, WaveEdge } from "./art";

/** The neon sign draws itself, the camera dives into the flask, and the sea falls away to show the page. */
export default function Intro() {
    const end = useCallback(() => {
        document.documentElement.dataset.intro = "off";
    }, []);

    // Any key, tap or scroll means the visitor wants the page, so the button is only the visible hint.
    useEffect(() => {
        const events = ["keydown", "pointerdown", "wheel"] as const;
        for (const name of events) window.addEventListener(name, end, { passive: true });
        return () => {
            for (const name of events) window.removeEventListener(name, end);
        };
    }, [end]);

    return (
        <div
            className="intro"
            onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) end();
            }}
        >
            <div className="intro-night">
                <NeonLogo drawn className="intro-logo" />
            </div>
            <div className="intro-sea" aria-hidden="true">
                <WaveEdge from="transparent" to={COLORS.cyan} />
            </div>
            <div className="intro-controls">
                <button type="button" className="btn btn-neon" onClick={end}>
                    Skip intro
                </button>
            </div>
        </div>
    );
}
