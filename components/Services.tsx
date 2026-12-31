import Section from "./Section";
import { Button, TextLink } from "./ui";
import { getProjectBySlug } from "../lib/projects";

const SERVICES = [
    {
        title: "Web Development",
        description:
            "Responsive, accessible websites and web apps built with modern frameworks and clean, maintainable code.",
        example: "hic-digital-archives",
    },
    {
        title: "Software Development",
        description:
            "End-to-end application development — from planning and architecture to deployment and support.",
        example: "eskor",
    },
    {
        title: "Software Engineering",
        description:
            "Robust, scalable systems designed with sound engineering practices, testing, and long-term maintainability in mind.",
        example: "weakchat",
    },
];

export default function Services() {
    return (
        <Section id="services" title="What I can help with" field="field-deep">
            <ul className="ruled">
                {SERVICES.map(({ title, description, example }) => {
                    const project = getProjectBySlug(example);
                    return (
                        <li key={title} className="ruled-row service">
                            <h3 className="row-title">{title}</h3>
                            <div>
                                <p>{description}</p>
                                {project && (
                                    <TextLink href={`/projects/${project.slug}`}>e.g. {project.shortName}</TextLink>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
            <Button href="#contact">Start a project</Button>
        </Section>
    );
}
