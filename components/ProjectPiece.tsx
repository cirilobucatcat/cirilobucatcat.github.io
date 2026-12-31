import type { CSSProperties } from "react";
import Image from "next/image";
import { TextLink, cx } from "./ui";
import type { Project } from "../lib/projects";

type ProjectPieceProps = {
    project: Project;
    /** "wide" puts the text beside the screenshot; "flip" is wide with the text first. */
    layout?: "wide" | "flip";
};

/** Links to the working demo and public code, when the project has them. */
export function ProjectLinks({ project }: { project: Project }) {
    return (
        <>
            {project.liveUrl && (
                <TextLink href={project.liveUrl} className="piece-extra">
                    Live demo<span className="sr-only">: {project.shortName}</span>
                </TextLink>
            )}
            {project.repoUrl && (
                <TextLink href={project.repoUrl} className="piece-extra">
                    Source<span className="sr-only">: {project.shortName}</span>
                </TextLink>
            )}
        </>
    );
}

export default function ProjectPiece({ project, layout }: ProjectPieceProps) {
    const crop = project.phoneCrop;
    return (
        <article className={cx("piece", layout && "piece-wide", layout === "flip" && "piece-flip")}>
            <div className="shot piece-shot">
                <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes={layout ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 768px) 600px, 100vw"}
                    className={cx(crop && "phone-crop")}
                    style={
                        {
                            objectPosition: project.imagePosition,
                            ...(crop && { "--phone-scale": crop.scale, "--phone-origin": crop.origin }),
                        } as CSSProperties
                    }
                />
            </div>
            <div className="piece-text">
                <h3 className="piece-title">{project.shortName}</h3>
                <p className="piece-meta">
                    <span className="pill">{project.status}</span> <span>{project.year}</span>
                </p>
                <p>{project.description}</p>
                <ul className="inline-list" aria-label={`Focus areas for ${project.shortName}`}>
                    {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                    ))}
                </ul>
                <p className="link-row">
                    <TextLink href={`/projects/${project.slug}`} className="piece-link">
                        Case study<span className="sr-only">: {project.shortName}</span>
                    </TextLink>
                    <ProjectLinks project={project} />
                </p>
            </div>
        </article>
    );
}
