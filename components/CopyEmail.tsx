"use client";

import { useEffect, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

/** Copies the address for visitors without a mail app. If copying is blocked, it shows the address to copy by hand. */
export default function CopyEmail({ email }: { email: string }) {
    const [state, setState] = useState<CopyState>("idle");

    useEffect(() => {
        if (state !== "copied") return;
        const timer = setTimeout(() => setState("idle"), 2500);
        return () => clearTimeout(timer);
    }, [state]);

    async function copy() {
        try {
            await navigator.clipboard.writeText(email);
            setState("copied");
        } catch {
            setState("failed");
        }
    }

    return (
        <>
            <button type="button" className="tb-btn tb-btn-ghost" onClick={copy}>
                {state === "copied" ? "copied" : "copy email"}
            </button>
            <span role="status" className={state === "failed" ? "basis-full text-body-sm text-ink-secondary" : "sr-only"}>
                {state === "copied" && "Email address copied"}
                {state === "failed" && (
                    <>
                        Copying was blocked. The address is <span className="text-ink select-all">{email}</span>
                    </>
                )}
            </span>
        </>
    );
}
