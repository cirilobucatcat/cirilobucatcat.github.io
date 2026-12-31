import type { ReactNode } from "react";
import { cx } from "./ui";
import type { SectionId } from "../lib/site";

type SectionProps = {
    id: SectionId;
    title: string;
    /** The colour field the section sits on, e.g. "field-cyan". */
    field: string;
    children: ReactNode;
};

/** One colour field of the home page, with its heading. */
export default function Section({ id, title, field, children }: SectionProps) {
    const headingId = `${id}-heading`;
    return (
        <section id={id} aria-labelledby={headingId} className={cx("field", field)}>
            <div className="wrap">
                <h2 id={headingId} className="section-title">
                    {title}
                </h2>
                {children}
            </div>
        </section>
    );
}
