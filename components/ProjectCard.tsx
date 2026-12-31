import { ChipList, Figure, SpecCard, Tag, TextLink } from "./blueprint";
import ProjectLinks from "./ProjectLinks";
import type { Project } from "../lib/projects";

/** A project in the grid under the featured one. `position` is its place in the full list, starting at 1. */
export default function ProjectCard({ project, position }: { project: Project; position: number }) {
    // The hero diagram is Fig. 01, so project figures start at 02.
    const figure = String(position + 1).padStart(2, "0");

    return (
        <SpecCard as="article" lift className="flex w-full flex-col sm:flex-row lg:flex-col">
            <Figure
                label={`Fig. ${figure}`}
                image={project.image}
                alt={project.imageAlt}
                imagePosition={project.imagePosition}
                sizes="(min-width: 1024px) 368px, (min-width: 640px) 42vw, 100vw"
                className="h-55 border-line-card max-sm:border-b sm:h-auto sm:flex-[0_0_42%] sm:border-r lg:h-55 lg:flex-none lg:border-r-0 lg:border-b"
            />

            <div className="flex min-w-0 grow flex-col gap-3 p-6">
                <p className="flex items-center justify-between gap-3 text-body-sm text-ink-muted">
                    <Tag>{project.status}</Tag>
                    <span>{project.year}</span>
                </p>
                <h3 className="type-heading-card">{project.shortName}</h3>
                <p className="text-body-sm text-ink-secondary">{project.description}</p>
                <ChipList items={project.tags} label={`Focus areas for ${project.shortName}`} />
                <p className="mt-auto flex flex-wrap gap-x-3 sm:gap-x-5">
                    <TextLink href={`/projects/${project.slug}`} arrow className="site-card-link">
                        case study<span className="sr-only">: {project.shortName}</span>
                    </TextLink>
                    <ProjectLinks project={project} />
                </p>
            </div>
        </SpecCard>
    );
}
