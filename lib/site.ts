import { EXPERIENCE } from "./experience";

export const SITE = {
    url: "https://cirilobucatcat.github.io",
    name: "Cirilo Bucatcat Jr.",
    role: "Full-stack Web Developer",
    title: "Cirilo Bucatcat Jr. — Full-stack Web Developer",
    description:
        "Portfolio of Cirilo Bucatcat Jr., a full-stack web developer building end-to-end web applications with React, Next.js, Node.js and Laravel.",
    email: "bucatcat1999@gmail.com",
    github: "https://github.com/cirilobucatcat",
    linkedin: "https://www.linkedin.com/in/cirilo-bucatcat-jr",
    resume: "https://drive.google.com/file/d/1ZgKPq9OZ05U5VAY5AWhZps49j0_KAz64/view?usp=drive_link",
    ogImage: "/og.png",
};

export type SectionId = "projects" | "stack" | "services" | "ai" | "experience" | "certificates" | "contact";

type SectionEntry = { id: SectionId; nav: string };

const ALL_SECTIONS: SectionEntry[] = [
    { id: "projects", nav: "Projects" },
    { id: "services", nav: "Services" },
    { id: "experience", nav: "Experience" },
    { id: "ai", nav: "AI" },
    { id: "stack", nav: "Stack" },
    { id: "certificates", nav: "Certs" },
    { id: "contact", nav: "Contact" },
];

/** Home page sections after the hero, in page order. */
export const SECTIONS = ALL_SECTIONS.filter((section) => section.id !== "experience" || EXPERIENCE.length > 0);

export const NAV_ITEMS = SECTIONS.map((section) => ({
    id: section.id,
    href: `/#${section.id}`,
    label: section.nav,
}));

/** Serialise JSON-LD for a script tag, escaping "<" as the Next.js docs recommend. */
export function jsonLd(data: object) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}
