"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NeonLogo } from "./lab/art";
import { cx } from "./ui";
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

/** True once the page has moved under the header, which then gets its own ground. */
function useScrolled() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 16);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);
    return scrolled;
}

export default function Header() {
    const [open, setOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const current = useCurrentSection();
    const scrolled = useScrolled();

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

        // Everything behind the menu leaves the tab order and the accessibility tree.
        const behind = document.querySelectorAll<HTMLElement>("main, .footer, .skip-link");
        behind.forEach((element) => (element.inert = true));
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        wide.addEventListener("change", onWide);
        return () => {
            behind.forEach((element) => (element.inert = false));
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
            wide.removeEventListener("change", onWide);
        };
    }, [open]);

    return (
        <header className={cx("nav", scrolled && "nav-stuck", open && "nav-open")}>
            <nav aria-label="Main" className="nav-bar">
                <div className="wrap nav-inner">
                    <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
                        <NeonLogo />
                        <span className="sr-only">CJ Lab, {SITE.name}, home</span>
                        <span className="nav-name" aria-hidden="true">
                            {SITE.name}
                        </span>
                    </Link>

                    <div className="nav-actions">
                        <Link href="/#contact" className="btn btn-outline nav-contact">
                            Contact
                        </Link>
                        <button
                            ref={menuButton}
                            type="button"
                            className="btn"
                            aria-expanded={open}
                            aria-controls="nav-links"
                            onClick={() => setOpen((v) => !v)}
                        >
                            {open ? "Close" : "Menu"}
                        </button>
                    </div>

                    <ul id="nav-links" className="nav-links">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="nav-link"
                                    aria-current={current === item.id ? "location" : undefined}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
}
