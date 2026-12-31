import ProjectPiece from "./ProjectPiece";
import Section from "./Section";
import { PROJECTS } from "../lib/projects";

/** The featured project's real workflow, from its case study. */
const WORKFLOW = [
    { who: "Graduate", title: "Deposit", detail: "Guided form, PDF upload" },
    { who: "Administrator", title: "Review", detail: "Submitted to approved" },
    { who: "Public", title: "Search, read and cite", detail: "Title, author, program" },
    { who: "Data", title: "Storage", detail: "Supabase, PostgreSQL" },
];

export default function Projects() {
    const [featured, ...others] = PROJECTS;
    // Pairs sit side by side; a project left over at the end gets the full width.
    const paired = others.slice(0, others.length - (others.length % 2));
    const last = others.length % 2 ? others[others.length - 1] : undefined;

    return (
        <Section id="projects" title="Things I've built" field="field-cyan">
            <div className="featured">
                <ProjectPiece project={featured} layout="wide" />
                <div className="workflow">
                    <h4>How {featured.shortName} works</h4>
                    <ol>
                    {WORKFLOW.map((step) => (
                        <li key={step.title}>
                            <strong>{step.title}</strong>
                            <span>{step.who}</span>
                            <span>{step.detail}</span>
                        </li>
                    ))}
                    </ol>
                </div>
            </div>

            {paired.length > 0 && (
                <ul className="pairs">
                    {paired.map((project) => (
                        <li key={project.slug}>
                            <ProjectPiece project={project} />
                        </li>
                    ))}
                </ul>
            )}
            {last && <ProjectPiece project={last} layout="flip" />}

            <p className="section-note">More case studies in progress</p>
        </Section>
    );
}
