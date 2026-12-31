import type { ReactNode } from "react";
import Link from "next/link";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

const isExternal = (href: string) => /^https?:\/\//.test(href);

type AnchorProps = { href: string; className?: string; children: ReactNode };

/** Internal links use the router; external ones open a new tab and say so to screen readers. */
export function SmartLink({ href, className, children }: AnchorProps) {
    if (isExternal(href)) {
        return (
            <a href={href} className={className} target="_blank" rel="noopener noreferrer">
                {children}
                <svg viewBox="0 0 12 12" className="new-tab" aria-hidden="true">
                    <path d="M2 10 10 2M3.5 2H10V8.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        );
    }
    if (/^(#|mailto:)/.test(href)) {
        return (
            <a href={href} className={className}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className={className}>
            {children}
        </Link>
    );
}

export function Button({ outline, className, ...props }: AnchorProps & { outline?: boolean }) {
    return <SmartLink {...props} className={cx("btn", outline && "btn-outline", className)} />;
}

export function TextLink({ className, ...props }: AnchorProps) {
    return <SmartLink {...props} className={cx("text-link", className)} />;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-03" becomes "Mar 2024"; a bare "2024" stays "2024". */
export function formatDate(value: string) {
    const match = /^(\d{4})-(\d{2})/.exec(value);
    const month = match ? MONTHS[Number(match[2]) - 1] : undefined;
    return match && month ? `${month} ${match[1]}` : value.slice(0, 4);
}
