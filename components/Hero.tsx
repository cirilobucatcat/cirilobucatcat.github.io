import HeroScene from "./lab/HeroScene";
import { Button } from "./ui";
import { SITE } from "../lib/site";

export default function Hero() {
    return (
        <section aria-labelledby="hero-heading" className="hero">
            <div className="wrap hero-copy">
                <h1 id="hero-heading">
                    <span className="hero-title">
                        I build <span className="nowrap">full-stack</span> web apps that ship
                    </span>{" "}
                    <span className="hero-name">
                        <span className="nowrap">{SITE.name},</span> <span className="nowrap">{SITE.role}</span>
                    </span>
                </h1>
                <p className="hero-lead">
                    I plan, build, and ship end-to-end web applications, <a href="#ai">using AI to move faster</a>. Focused on production-ready
                    systems that solve real problems. <strong>Available for new projects.</strong>
                </p>
                <div className="actions hero-actions">
                    <Button href="#contact">Start a project</Button>
                    <Button href={SITE.resume} outline>
                        View resume
                    </Button>
                </div>
            </div>
            <HeroScene />
        </section>
    );
}
