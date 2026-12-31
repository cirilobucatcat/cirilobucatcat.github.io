import { TextLink } from "./blueprint";
import type { Project } from "../lib/projects";

/** Links to the working demo and public code, when the project has them. */
export default function ProjectLinks({ project }: { project: Project }) {
    return (
        <>
            {project.liveUrl && (
                <TextLink href={project.liveUrl} variant="quiet" arrow="↗" className="site-card-extra">
                    live demo<span className="sr-only">: {project.shortName}</span>
                </TextLink>
            )}
            {project.repoUrl && (
                <TextLink href={project.repoUrl} variant="quiet" arrow="↗" className="site-card-extra">
                    source<span className="sr-only">: {project.shortName}</span>
                </TextLink>
            )}
        </>
    );
}
