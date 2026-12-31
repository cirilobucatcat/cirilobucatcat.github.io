import Section from "./Section";
import { cx } from "./ui";

type Group = {
    name: string;
    /** The highlighted group, drawn larger with a Core marker. One only. */
    core?: boolean;
    tools: string[];
};

const GROUPS: Group[] = [
    { name: "Languages", tools: ["JavaScript", "TypeScript", "Python", "PHP", "Dart"] },
    { name: "Frontend", tools: ["React", "Next.js", "Vue.js", "Angular", "Flutter", "Tailwind CSS"] },
    { name: "Backend and data", tools: ["Node.js", "Laravel", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "REST APIs"] },
    { name: "Tooling", tools: ["Git", "Docker", "AWS", "DigitalOcean", "Linux", "Nginx", "Apache", "Figma", "Jira", "Bitbucket"] },
    { name: "AI", core: true, tools: ["LLM APIs", "AI agents", "AI-assisted dev"] },
];

export default function TechStack() {
    return (
        <Section id="stack" title="The tools I reach for" field="field-night field-continues">
            <dl className="stack">
                {GROUPS.map((group) => (
                    <div key={group.name} className={cx(group.core && "stack-core")}>
                        <dt>
                            {group.name}
                            {group.core && <span className="pill">Core</span>}
                        </dt>
                        <dd>
                            <ul className="inline-list">
                                {group.tools.map((tool) => (
                                    <li key={tool}>{tool}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
            <p className="section-note">Always learning the next one</p>
        </Section>
    );
}
