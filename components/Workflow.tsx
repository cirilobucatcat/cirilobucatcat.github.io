import Section from "./Section";

const STEPS = [
    {
        name: "Plan",
        ai: "Drafts specs, data models, and task breakdowns.",
        me: "Set the scope, trade-offs, and architecture.",
    },
    {
        name: "Build",
        ai: "Scaffolds boilerplate and suggests implementations.",
        me: "Shape, refactor, and own every line that ships.",
    },
    {
        name: "Review",
        ai: "Flags bugs and drafts tests.",
        me: "Verify, challenge, and decide what merges.",
    },
    {
        name: "Ship",
        ai: "Writes docs and deploy scripts.",
        me: "Release, monitor, and iterate.",
    },
];

const SUMMARY = [
    "Less boilerplate, more time for design decisions",
    "Faster feedback from idea to working prototype",
    "I review and own everything that ships",
];

/** Two tubes run across the four steps: AI's is empty glass, mine is full. */
export default function Workflow() {
    return (
        <Section id="ai" title="How AI made my development faster" field="field-night">
            <ol className="tubes">
                {STEPS.map((step) => (
                    <li key={step.name} className="tube-step">
                        <h3 className="tube-title">{step.name}</h3>
                        {/* contents: both parts join the step's grid, so the tubes line up across steps. */}
                        <dl className="contents">
                            <div className="tube tube-ai">
                                <dt>AI</dt>
                                <dd>{step.ai}</dd>
                            </div>
                            <div className="tube tube-me">
                                <dt>Me</dt>
                                <dd>{step.me}</dd>
                            </div>
                        </dl>
                    </li>
                ))}
            </ol>
            <ul className="summary-lines">
                {SUMMARY.map((line) => (
                    <li key={line}>{line}</li>
                ))}
            </ul>
        </Section>
    );
}
