import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
    // Open external links in a new tab; keep internal links as-is.
    a: ({ href = "", ...props }) =>
        /^https?:\/\//.test(href) ? (
            <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
        ) : (
            <a href={href} {...props} />
        ),
};

export function useMDXComponents(): MDXComponents {
    return components;
}
