import type { Metadata } from "next";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import TechStack from "../components/TechStack";
import Services from "../components/Services";
import Workflow from "../components/Workflow";
import Experience from "../components/Experience";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Intro from "../components/lab/Intro";
import { IslandShore, WaveEdge } from "../components/lab/art";
import { EXPERIENCE } from "../lib/experience";
import { SITE, jsonLd } from "../lib/site";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
};

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${SITE.url}/#website`,
            url: SITE.url,
            name: SITE.name,
            description: SITE.description,
            inLanguage: "en",
            publisher: { "@id": `${SITE.url}/#person` },
        },
        {
            "@type": "Person",
            "@id": `${SITE.url}/#person`,
            name: SITE.name,
            url: SITE.url,
            jobTitle: SITE.role,
            email: `mailto:${SITE.email}`,
            sameAs: [SITE.github, SITE.linkedin],
            alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Leyte Normal University",
            },
            knowsAbout: [
                "JavaScript",
                "TypeScript",
                "Python",
                "PHP",
                "React",
                "Next.js",
                "Vue.js",
                "Tailwind CSS",
                "Node.js",
                "Laravel",
                "PostgreSQL",
                "MySQL",
                "MongoDB",
                "Docker",
                "LLM APIs",
            ],
        },
    ],
};

export default function Home() {
    return (
        <main id="main-content">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
            <Intro />
            <Hero />
            <Projects />
            <WaveEdge from="var(--cyan)" to="var(--deep)" drift />
            <Services />
            {EXPERIENCE.length > 0 && <IslandShore />}
            <Experience />
            <Workflow />
            <TechStack />
            <WaveEdge from="var(--night)" to="var(--violet)" />
            <Certificates />
            <Contact />
        </main>
    );
}
