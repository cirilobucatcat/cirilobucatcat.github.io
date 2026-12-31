import { Figure, SpecCard, SpecRow, Tag, TextLink } from "./blueprint";
import ProjectLinks from "./ProjectLinks";
import type { Project } from "../lib/projects";

/** The first project, drawn large. The hero diagram is Fig. 01, so this is Fig. 02. */
export default function FeaturedProject({ project }: { project: Project }) {
    return (
        <SpecCard as="article" lift className="flex flex-wrap">
            <Figure
                label="Fig. 02"
                image={project.image}
                alt={project.imageAlt}
                imagePosition={project.imagePosition}
                phoneCrop={project.phoneCrop}
                sizes="(min-width: 1024px) 660px, 100vw"
                className="aspect-3/2 min-h-0 min-w-0 flex-[1.3_1_440px] border-r border-b border-line-dash lg:aspect-auto lg:min-h-85"
            />

            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4.5 p-6 sm:p-8">
                <ul className="flex flex-wrap gap-2" aria-label="Project type">
                    <li>
                        <Tag tone="amber">Featured</Tag>
                    </li>
                    <li>
                        <Tag>{project.status}</Tag>
                    </li>
                    {project.tags.map((tag) => (
                        <li key={tag}>
                            <Tag>{tag}</Tag>
                        </li>
                    ))}
                </ul>

                <h3 className="type-heading-feature">{project.shortName}</h3>
                <p className="text-body text-ink-secondary">{project.description}</p>

                <dl>
                    <SpecRow label="Stack">{project.stack.join(" · ")}</SpecRow>
                    <SpecRow label="Role">{project.role}</SpecRow>
                    <SpecRow label="Year">{project.year}</SpecRow>
                </dl>

                <p className="mt-auto flex flex-wrap gap-x-5">
                    <TextLink href={`/projects/${project.slug}`} arrow className="site-card-link">
                        case study<span className="sr-only">: {project.shortName}</span>
                    </TextLink>
                    <ProjectLinks project={project} />
                </p>
            </div>
        </SpecCard>
    );
}
