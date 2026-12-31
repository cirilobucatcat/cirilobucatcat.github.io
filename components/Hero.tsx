import { Button, Caret, LayerStack, Prompt, SpecCard, StatusBadge, TextLink, type Layer } from "./blueprint";
import { PROJECTS } from "../lib/projects";
import { SHEET_TOTAL, SITE } from "../lib/site";

/** The featured project's real workflow, from its case study. */
const LAYERS: Layer[] = [
    { index: "01", label: "Graduate", title: "Deposit", meta: "guided form · PDF upload" },
    { index: "02", label: "Administrator", title: "Review", meta: "submitted → approved", active: true },
    { index: "03", label: "Public", title: "Search, read and cite", meta: "title · author · program" },
    { index: "04", label: "Data", title: "Storage", meta: "Supabase · PostgreSQL" },
];

export default function Hero() {
    const featured = PROJECTS[0];

    return (
        <section aria-labelledby="hero-heading" className="site-hero">
            <div aria-hidden="true" className="site-glow -top-40 left-[62%] -ml-95 h-140 w-190" />

            <div className="site-container relative flex flex-wrap items-center gap-x-12 gap-y-14 pt-20 pb-18">
                <div className="flex min-w-0 flex-[1_1_520px] flex-col items-start gap-6.5">
                    <StatusBadge>Status: available for new projects</StatusBadge>
                    <Prompt command="whoami && ./build --with-ai" typed />

                    <h1 id="hero-heading" className="flex flex-col gap-6.5">
                        <span className="type-display-lg">
                            I build <span className="whitespace-nowrap">full-stack</span> web apps that <span className="text-amber">ship</span>
                            <Caret tone="signal" />
                        </span>{" "}
                        <span className="flex flex-col gap-1">
                            <span className="type-heading-card">{SITE.name}</span>{" "}
                            <span className="text-body font-normal tracking-normal text-ink-secondary">{SITE.role}</span>
                        </span>
                    </h1>

                    <p className="max-w-140 text-body-lg text-ink-secondary">
                        I plan, build, and ship end-to-end web applications,{" "}
                        <a href="#ai" className="underline decoration-line-chip underline-offset-4 transition-colors hover:text-ink">
                            using AI to move faster
                        </a>
                        . Focused on production-ready systems that solve real problems.
                    </p>

                    <div className="flex flex-wrap gap-3.5">
                        <Button href="#contact" arrow>
                            start a project
                        </Button>
                        <Button href={SITE.resume} variant="ghost" arrow="↗">
                            view resume
                        </Button>
                    </div>
                </div>

                <SpecCard
                    as="figure"
                    surface="window"
                    className="flex max-w-135 min-w-0 flex-[1_1_400px] flex-col border-line-chip p-5 shadow-(--shadow-window)"
                >
                    <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-line-dash pb-3.5 text-label tracking-[0.06em] uppercase">
                        <span>
                            <span className="text-amber">Fig. 01</span> <span className="text-ink-muted">· {featured.shortName}</span>
                        </span>
                        <span className="text-ink-secondary">{featured.status}</span>
                    </figcaption>
                    <LayerStack layers={LAYERS} className="pt-4.5 pb-3.5" />
                    <p className="flex flex-wrap items-center justify-between gap-x-3 border-t border-line-dash pt-1.5">
                        <TextLink href={`/projects/${featured.slug}`} arrow>
                            case study<span className="sr-only">: {featured.shortName}</span>
                        </TextLink>
                        <span className="text-label tracking-[0.06em] text-ink-muted uppercase" aria-hidden="true">
                            Sheet 01 / {SHEET_TOTAL}
                        </span>
                    </p>
                </SpecCard>
            </div>
        </section>
    );
}
