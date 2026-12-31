import Section from "./Section";
import { Button, formatDate } from "./ui";
import { EXPERIENCE } from "../lib/experience";
import { SITE } from "../lib/site";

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
                    const [lead, ...rest] = role.highlights;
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
                                {lead && <p>{lead}</p>}
                                {rest.length > 0 && (
                                    <details className="more">
                                        <summary>
                                            <span className="more-closed">Show {rest.length} more</span>
                                            <span className="more-open">Show less</span>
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
