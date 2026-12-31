import { SpecCard } from "./blueprint";
import Section from "./Section";

type Module = {
    name: string;
    /** The highlighted module: amber row with a CORE marker. One per group. */
    core?: boolean;
    tools: string[];
};

const MODULES: Module[] = [
    { name: "languages", tools: ["JavaScript", "TypeScript", "Python", "PHP", "Dart"] },
    { name: "frontend", tools: ["React", "Next.js", "Vue.js", "Angular", "Flutter", "Tailwind CSS"] },
    { name: "backend_data", tools: ["Node.js", "Laravel", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "REST APIs"] },
    { name: "ai", core: true, tools: ["LLM APIs", "AI agents", "AI-assisted dev"] },
    { name: "tooling", tools: ["Git", "Docker", "AWS", "DigitalOcean", "Linux", "Nginx", "Apache", "Figma", "Jira", "Bitbucket"] },
];

const TOOL_COUNT = MODULES.reduce((total, mod) => total + mod.tools.length, 0);

export default function TechStack() {
    return (
        <Section id="stack" title="The tools I reach for" command="cat stack.json | jq '.modules'">
            <SpecCard as="dl">
                {MODULES.map((mod) => (
                    <div key={mod.name} className={`site-stack-row ${mod.core ? "site-stack-core" : ""}`}>
                        <dt className="text-body-sm font-bold">
                            <span className="text-ink-muted">mod/</span>
                            {mod.name}
                            {mod.core && <span className="ml-3 text-label text-amber">CORE</span>}
                        </dt>
                        <dd>
                            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-body-sm text-ink-secondary">
                                {mod.tools.map((tool) => (
                                    <li key={tool}>{tool}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </SpecCard>

            <p className="text-body-sm text-ink-muted">
                <span className="text-signal" aria-hidden="true">
                    ✓
                </span>{" "}
                {MODULES.length} modules · {TOOL_COUNT} tools loaded <span aria-hidden="true">·</span> always learning the next one
            </p>
        </Section>
    );
}
