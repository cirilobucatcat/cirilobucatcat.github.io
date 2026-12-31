import { Prompt, RoleLine, TerminalWindow } from "./blueprint";
import Section from "./Section";

const STEPS = [
    {
        name: "plan",
        ai: "Drafts specs, data models, and task breakdowns.",
        me: "Set the scope, trade-offs, and architecture.",
    },
    {
        name: "build",
        ai: "Scaffolds boilerplate and suggests implementations.",
        me: "Shape, refactor, and own every line that ships.",
    },
    {
        name: "review",
        ai: "Flags bugs and drafts tests.",
        me: "Verify, challenge, and decide what merges.",
    },
    {
        name: "ship",
        ai: "Writes docs and deploy scripts.",
        me: "Release, monitor, and iterate.",
    },
];

const SUMMARY = [
    "less boilerplate, more time for design decisions",
    "faster feedback from idea to working prototype",
    "I review and own everything that ships",
];

export default function Workflow() {
    return (
        <Section id="ai" title="How AI made my development faster" command="ai --workflow --explain">
            <ol className="site-lanes">
                {STEPS.map((step) => (
                    <li key={step.name} className="site-lane-step">
                        <h3 className="site-lane-head type-heading-card">{step.name}()</h3>
                        {/* contents: the two rows join the step's grid, so the lanes line up across steps. */}
                        <dl className="contents">
                            <RoleLine role="ai" className="site-lane">
                                {step.ai}
                            </RoleLine>
                            <RoleLine role="me" className="site-lane site-lane-me">
                                {step.me}
                            </RoleLine>
                        </dl>
                    </li>
                ))}
            </ol>

            <TerminalWindow bar={false} bodyClassName="px-6 py-5">
                <Prompt command="ai --summary" />
                <ul>
                    {SUMMARY.map((line) => (
                        <li key={line}>
                            <span className="tb-check" aria-hidden="true">
                                ✓
                            </span>{" "}
                            <span className="text-ink-secondary">{line}</span>
                        </li>
                    ))}
                </ul>
            </TerminalWindow>
        </Section>
    );
}
