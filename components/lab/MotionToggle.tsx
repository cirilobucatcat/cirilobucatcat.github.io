"use client";

import { useSyncExternalStore } from "react";
import { MOTION_KEY } from "../../lib/intro";

const CHANGE = "cj-lab-motion-change";

function subscribe(onChange: () => void) {
    window.addEventListener(CHANGE, onChange);
    return () => window.removeEventListener(CHANGE, onChange);
}

const isPaused = () => document.documentElement.dataset.motion === "paused";

/** Stops or restarts every looping drawing on the site, and remembers the choice. Hidden when the visitor's device already asks for less motion. */
export default function MotionToggle() {
    const paused = useSyncExternalStore(subscribe, isPaused, () => false);

    function toggle() {
        const root = document.documentElement;
        if (paused) delete root.dataset.motion;
        else root.dataset.motion = "paused";
        try {
            if (paused) localStorage.removeItem(MOTION_KEY);
            else localStorage.setItem(MOTION_KEY, "paused");
        } catch {
            // Storage is blocked: the choice still holds until the page is closed.
        }
        window.dispatchEvent(new Event(CHANGE));
    }

    return (
        <button type="button" className="motion-toggle" onClick={toggle}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="currentColor" stroke="currentColor" strokeLinejoin="round" strokeWidth="2">
                {paused ? <path d="M5 3.5 16 10 5 16.5Z" /> : <path d="M4.5 3.5H7V16.5H4.5ZM13 3.5H15.5V16.5H13Z" />}
            </svg>
            {paused ? "Play motion" : "Pause motion"}
        </button>
    );
}
