import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "../../../components/ui";
import { WaveEdge } from "../../../components/lab/art";
import { PROJECTS, getProjectBySlug, getAdjacentProjects } from "../../../lib/projects";
import { SITE, jsonLd } from "../../../lib/site";

type PageParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return {};

    const image = {
        url: `/${project.slug}/main.png`,
        alt: project.imageAlt,
    };

    return {
        title: project.name,
        description: project.description,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            type: "article",
            locale: "en_US",
            url: `/projects/${project.slug}`,
            siteName: SITE.name,
            title: `${project.name} — ${SITE.name}`,
            description: project.description,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title: `${project.name} — ${SITE.name}`,
            description: project.description,
            images: [image],
        },
    };
}

export default async function ProjectDetailPage({ params }: PageParams) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();

    const url = `${SITE.url}/projects/${project.slug}`;
    const { previous, next } = getAdjacentProjects(project.slug);
    const { default: Content } = await import(`@/content/projects/${project.slug}.md`);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
                    { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE.url}/#projects` },
                    { "@type": "ListItem", position: 3, name: project.name, item: url },
                ],
            },
            {
                "@type": "CreativeWork",
                "@id": `${url}#project`,
                url,
                name: project.name,
                headline: project.name,
                description: project.description,
                abstract: project.summary,
                image: `${SITE.url}/${project.slug}/main.png`,
                dateCreated: project.year,
                keywords: [...project.tags, ...project.stack].join(", "),
                inLanguage: "en",
                author: { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.name, url: SITE.url },
            },
        ],
    };

    return (
        <main id="main-content">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />

            <article>
                <header className="case-head">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb">
                            <ol className="crumbs">
                                <li>
                                    <Link href="/">Home</Link>
                                </li>
                                <li>
                                    <Link href="/#projects">Projects</Link>
                                </li>
                                <li aria-current="page">{project.shortName}</li>
                            </ol>
                        </nav>
                        <h1 className="case-title">{project.name}</h1>
                        <p className="case-lead">{project.description}</p>
                        {(project.liveUrl || project.repoUrl) && (
                            <div className="actions">
                                {project.liveUrl && <Button href={project.liveUrl}>Live demo</Button>}
                                {project.repoUrl && (
                                    <Button href={project.repoUrl} outline>
                                        Source
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </header>

                <WaveEdge from="var(--pink)" to="var(--cyan)" drift />
                <div className="case-sea">
                    <div className="wrap">
                        <div className="shot case-shot" style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}>
                            <Image src={project.image} alt={project.imageAlt} fill preload sizes="(min-width: 1368px) 1240px, 100vw" />
                        </div>
                        <dl className="facts">
                            <div>
                                <dt>Status</dt>
                                <dd>{project.status}</dd>
                            </div>
                            <div>
                                <dt>Role</dt>
                                <dd>{project.role}</dd>
                            </div>
                            <div>
                                <dt>Year</dt>
                                <dd>
                                    <time dateTime={project.year}>{project.year}</time>
                                </dd>
                            </div>
                            <div>
                                <dt>Stack</dt>
                                <dd>{project.stack.join(", ")}</dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <div className="field field-night">
                    <div className="wrap">
                        <div className="prose">
                            <Content />
                        </div>

                        {project.gallery.length > 0 && (
                            <section aria-labelledby="gallery-heading" className="gallery">
                                <h2 id="gallery-heading" className="gallery-title">
                                    Gallery
                                </h2>
                                <ul>
                                    {project.gallery.map((image) => (
                                        <li key={image.src} className="shot">
                                            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 840px) 50vw, 100vw" />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>
                </div>
            </article>

            {PROJECTS.length > 1 && (
                <nav aria-label="More projects" className="field field-pink more-projects">
                    <div className="wrap">
                        <Link href={`/projects/${next.slug}`} className="next-project">
                            <span>Next</span> {next.shortName}
                        </Link>
                        <Link href={`/projects/${previous.slug}`} className="text-link">
                            Previous: {previous.shortName}
                        </Link>
                    </div>
                </nav>
            )}
        </main>
    );
}
