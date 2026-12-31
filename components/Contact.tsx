import CopyEmail from "./CopyEmail";
import { COLORS, Palm } from "./lab/art";
import { Button, TextLink } from "./ui";
import { SITE } from "../lib/site";

export default function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-heading" className="field field-yellow contact">
            <div className="wrap">
                <h2 id="contact-heading" className="section-title contact-title">
                    Let&apos;s build something worth shipping
                </h2>
                <p className="contact-lead">
                    Have a project in mind or just want to say hello? Send me an email and I&apos;ll reply within one business day. Tell me what
                    you&apos;re building, who it&apos;s for and when you need it.
                </p>
                <address>
                    <a href={`mailto:${SITE.email}`} className="contact-email">
                        {SITE.email}
                    </a>
                    <div className="actions">
                        <Button href={`mailto:${SITE.email}`}>Send an email</Button>
                        <CopyEmail email={SITE.email} />
                    </div>
                    <p className="link-row">
                        <TextLink href={SITE.github}>GitHub</TextLink>
                        <TextLink href={SITE.linkedin}>LinkedIn</TextLink>
                        <TextLink href={SITE.resume}>View resume</TextLink>
                    </p>
                </address>
            </div>
            <svg aria-hidden="true" viewBox="0 0 560 620" className="contact-palm">
                <path d="M0 620C70 520 190 470 300 470S510 520 600 620Z" fill={COLORS.night} />
                <g transform="translate(290 490) scale(-9.4 9.4) translate(-105 -127)">
                    <Palm trunk={COLORS.night} fronds={COLORS.night} />
                </g>
            </svg>
        </section>
    );
}
