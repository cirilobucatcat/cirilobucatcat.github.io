import Section from "./Section";
import { Button, formatDate } from "./ui";
import { EXPERIENCE } from "../lib/experience";
import { SITE } from "../lib/site";

/** How many highlights each role shows before the rest fold. */
const SHOWN = 2;

function Highlights({ lines }: { lines: string[] }) {
    return (
        <ul className="bullets">
            {lines.map((line) => (
                <li key={line}>{line}</li>
            ))}
        </ul>
    );
}

export default function Experience() {
    if (EXPERIENCE.length === 0) return null;

    return (
        <Section id="experience" title="Where I've shipped" field="field-pink">
            <ol className="ruled">
                {EXPERIENCE.map((role) => {
                    const shown = role.highlights.slice(0, SHOWN);
                    const rest = role.highlights.slice(SHOWN);
                    return (
                        <li key={`${role.title}-${role.company ?? ""}-${role.start}`} className="ruled-row">
                            <p className="row-date">
                                <time dateTime={role.start}>{formatDate(role.start)}</time> to{" "}
                                {role.end ? <time dateTime={role.end}>{formatDate(role.end)}</time> : "present"}
                            </p>
                            <div>
                                <h3 className="row-title">
                                    {role.title}
                                    {role.company && `, ${role.company}`}
                                </h3>
                                {shown.length > 0 && <Highlights lines={shown} />}
                                {rest.length > 0 && (
                                    <details className="more">
                                        <summary>
                                            <span className="more-closed">Show {rest.length} more</span>
                                            <span className="more-open">Show less</span>
                                            <span className="sr-only"> about {role.company ? `${role.title} at ${role.company}` : role.title}</span>
                                        </summary>
                                        <Highlights lines={rest} />
                                    </details>
                                )}
                                {role.stack && role.stack.length > 0 && (
                                    <ul className="inline-list" aria-label={role.company ? `Stack used at ${role.company}` : `Stack used as ${role.title}`}>
                                        {role.stack.map((tool) => (
                                            <li key={tool}>{tool}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
            <Button href={SITE.resume}>View resume</Button>
        </Section>
    );
}
