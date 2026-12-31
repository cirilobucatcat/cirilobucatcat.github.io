"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Caret, cx } from "./blueprint";
import { NAV_ITEMS, SECTIONS, SITE, type SectionId } from "../lib/site";

/** The home page section at the reading position, or null in the hero and on other pages. */
function useCurrentSection() {
    const pathname = usePathname();
    const [current, setCurrent] = useState<SectionId | null>(null);

    useEffect(() => {
        const visible = new Set<string>();
        // A thin band just above the middle of the screen: only one section crosses it at a time.
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id);
                    else visible.delete(entry.target.id);
                }
                setCurrent(SECTIONS.findLast((section) => visible.has(section.id))?.id ?? null);
            },
            { rootMargin: "-40% 0px -59% 0px" },
        );
        for (const { id } of SECTIONS) {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        }
        return () => {
            observer.disconnect();
            setCurrent(null);
        };
    }, [pathname]);

    return current;
}

export default function Header() {
    const [open, setOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const current = useCurrentSection();

    // While the menu is open: lock the page behind it, close on Escape, and close if the window grows to the wide layout.
    useEffect(() => {
        if (!open) return;
        const wide = window.matchMedia("(min-width: 64rem)");

        function onKey(e: KeyboardEvent) {
            if (e.key !== "Escape") return;
            setOpen(false);
            menuButton.current?.focus();
        }
        function onWide() {
            if (wide.matches) setOpen(false);
        }

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        wide.addEventListener("change", onWide);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
            wide.removeEventListener("change", onWide);
        };
    }, [open]);

    return (
        <header className="tb-nav">
            <nav aria-label="Main" className="tb-nav-inner">
                <Link href="/" className="tb-nav-brand" onClick={() => setOpen(false)}>
                    <span className="tb-nav-tilde" aria-hidden="true">
                        ~/
                    </span>
                    <span>{SITE.handle}</span>
                    <span className="sr-only">, home</span>
                    <span className="tb-nav-prompt" aria-hidden="true">
                        $
                    </span>
                    <Caret />
                </Link>

                <button
                    ref={menuButton}
                    type="button"
                    className="tb-btn tb-btn-ghost tb-btn-sm lg:hidden"
                    aria-expanded={open}
                    aria-controls="nav-links"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? "close" : "menu"}
                </button>

                <ul
                    id="nav-links"
                    className={cx(
                        "basis-full flex-col border-t border-line-rule pt-2 pb-3",
                        "max-lg:max-h-[calc(100dvh-76px)] max-lg:flex-nowrap max-lg:overflow-y-auto max-lg:overscroll-contain",
                        "lg:flex lg:basis-auto lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-0.5 lg:border-t-0 lg:p-0",
                        open ? "flex" : "hidden",
                    )}
                >
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="tb-nav-link block max-lg:px-0"
                                aria-current={current === item.id ? "location" : undefined}
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="max-lg:mt-2">
                        <Link
                            href="/#contact"
                            className="tb-btn tb-btn-ghost tb-btn-sm tb-nav-cta max-lg:ml-0"
                            aria-current={current === "contact" ? "location" : undefined}
                            onClick={() => setOpen(false)}
                        >
                            ./contact
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
