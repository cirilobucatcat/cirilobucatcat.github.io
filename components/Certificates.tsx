import Section from "./Section";
import { TextLink } from "./ui";

const CERTIFICATES = [
    {
        title: "Google Cybersecurity Professional Certificate (v.2)",
        description: "Certified training covering core cybersecurity principles and best practices.",
        year: "2026",
        link: "https://www.credly.com/badges/1be80ef6-ea03-47fc-b5f5-d105242903d3/public_url",
    },
    {
        title: "Google Digital Marketing & E-\u2060commerce Professional Certificate (v.2)",
        description: "Certified training covering digital marketing strategy, channels, and analytics.",
        year: "2026",
        link: "https://www.credly.com/badges/7b6d5d11-30fd-494c-b0e2-291aab5c306f/public_url",
    },
];

export default function Certificates() {
    return (
        <Section id="certificates" title="Verified skills" field="field-violet">
            <ul className="certs">
                {CERTIFICATES.map((cert) => (
                    <li key={cert.title}>
                        <h3 className="row-title">{cert.title}</h3>
                        <p>{cert.description}</p>
                        <p className="link-row">
                            <span>
                                Issued <time dateTime={cert.year}>{cert.year}</time> via Credly
                            </span>
                            <TextLink href={cert.link}>
                                Verify<span className="sr-only">: {cert.title}</span>
                            </TextLink>
                        </p>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
