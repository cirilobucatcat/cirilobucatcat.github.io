/** Case-study body (Overview, Key features, …) lives in content/projects/<slug>.md. */
export type ProjectStatus = "Live" | "Concept" | "In development";

export type Project = {
    slug: string;
    /** Full title, used on the case study. */
    name: string;
    /** Product name alone, used on home page cards. */
    shortName: string;
    status: ProjectStatus;
    description: string;
    /** Short plain-text abstract, used for structured data. */
    summary: string;
    tags: string[];
    stack: string[];
    role: string;
    year: string;
    liveUrl?: string;
    repoUrl?: string;
    /** Shown on the pages. public/<slug>/main.png is the PNG copy used for social previews. */
    image: StaticImageData;
    imageAlt: string;
    /** Which part of the image stays visible when a card crops it, e.g. "40% 50%". Default centre. */
    imagePosition?: string;
    /** Zoom on phones, where a full desktop screenshot is too small to read. Featured project only. */
    phoneCrop?: { scale: number; origin: string };
    gallery: { src: string; alt: string }[];
};

import weakChatMain from '@/public/weakchat/main.webp'
import charlotteMain from '@/public/charlotte/main.webp'
import hicDigitalArchivesMain from '@/public/hic-digital-archives/main.webp'

import eskorMain from '@/public/eskor/main.webp'

import { StaticImageData } from 'next/image';

/** In page order. The first project is the featured one on the home page. */
export const PROJECTS: Project[] = [
    {
        slug: "hic-digital-archives",
        name: "HIC Digital Archives: Turning a Thesis Policy into a Working Repository",
        shortName: "HIC Digital Archives",
        status: "Live",
        description:
            "A case study on building the official graduate thesis repository for Holy Infant College of Tacloban City, from guided deposit to admin review to public search.",
        summary:
            "HIC Digital Archives is the official online repository of graduate theses at Holy Infant College of Tacloban City, built with Next.js. Graduates deposit their work, an administrator reviews it, and the public can search, read and cite it.",
        tags: ["Digital Archive", "Education", "Full-stack"],
        stack: ["Next.js", "React", "Supabase", "PostgreSQL"],
        role: "Designer & full-stack developer",
        year: "2026",
        liveUrl: "https://www.hic-digital-archives.com/",
        repoUrl: "",
        image: hicDigitalArchivesMain,
        imageAlt: "Home page of HIC Digital Archives with a thesis search bar over the campus Mercy Building",
        imagePosition: "40% 50%",
        phoneCrop: { scale: 1.85, origin: "30% 0%" },
        gallery: [
            {
                src: '/hic-digital-archives/gallery1.png',
                alt: 'HIC Digital Archives login page'
            },
        ],
    },
    {
        slug: "charlotte",
        name: "Charlotte — Case Study",
        shortName: "Charlotte",
        status: "Concept",
        description:
            "An online storefront for a made-to-order pâtisserie. UI/UX design, design system and front-end architecture.",
        summary:
            "Charlotte is a made-to-order cake shop for signature cakes, petits gâteaux, gift boxes and custom celebration cakes, for collection or delivery. The brief was to design the online experience around one brand colour, #ED96D7, taking cues from a cake-shop landing page on Dribbble. The result is an editorial storefront on a warm cream ground: a refined serif with one italic accent word per headline, quiet uppercase labels, hairlines instead of shadows, and the brand pink used as large, confident fields. Every product sits inside an arch. I took the design through three visual directions, then turned the chosen one into a working prototype, a handoff spec for a Next.js build, and a reusable design system.",
        tags: ["E-commerce", "Full-stack"],
        stack: ["Next.js", "TypeScript", "Supabase", "Vite", "TailwindCSS"],
        role: "Solo developer",
        year: "2026",
        liveUrl: "https://charlotte-jade-psi.vercel.app/",
        repoUrl: "https://github.com/cirilobucatcat/charlotte",
        image: charlotteMain,
        imageAlt: "Charlotte home page: the headline Cakes for moments worth keeping beside a pink cake under an arch",
        imagePosition: "20% 50%",
        gallery: [],
    },
    {
        slug: "eskor",
        name: "Eskor",
        shortName: "Eskor",
        status: "In development",
        description:
            "An offline scorekeeping app for basketball and volleyball matches, on Android and iPhone.",
        summary:
            "Eskor is an offline scorekeeping app for sports matches. The Host saves teams, sets a PIN and starts a match, and the Scorer records a whole basketball or volleyball match, fixing mistakes from an audit trail.",
        tags: ["Mobile", "Offline-first", "Sports"],
        stack: ["Flutter", "Dart", "Drift (SQLite)", "Riverpod", "go_router"],
        role: "Solo developer",
        year: "2026",
        image: eskorMain,
        imageAlt: "Three Eskor phone screens: a final box score, basketball scoring and volleyball scoring",
        gallery: [
            {
                src: "/eskor/gallery1.png",
                alt: "Eskor's match list, team editor and volleyball line-ups",
            },
            {
                src: "/eskor/gallery2.png",
                alt: "A finished basketball match in Eskor with its box score and audit trail",
            },
        ],
    },
    {
        slug: "weakchat",
        name: "WeakChat: Building a Chat App That Doesn't Lie to Its Users",
        shortName: "WeakChat",
        status: "Live",
        description:
            "A case study on designing a lightweight, offline-first, end-to-end encrypted messenger from scratch.",
        summary:
            "WeakChat is an offline-first, end-to-end encrypted chat app for web and mobile, built as a Progressive Web App with React and Firebase.",
        tags: ["Real-time", "Chat", "Full-stack"],
        stack: ["React 19", "TypeScript", "Firebase", "PWA", "Vite", "TailwindCSS", "Web Crypto API"],
        role: "Solo developer",
        year: "2026",
        liveUrl: "https://offline-first-chat.vercel.app/",
        repoUrl: "https://github.com/cirilobucatcat/offline-first-chat",
        image: weakChatMain,
        imageAlt: "WeakChat home page: the headline Your messages wait for you beside an encrypted chat that is waiting for a network",
        imagePosition: "0% 50%",
        gallery: [],
    },
];

export function getProjectBySlug(slug: string) {
    return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
    const index = PROJECTS.findIndex((project) => project.slug === slug);
    const previous = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
    const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];
    return { previous, next };
}