import { TextLink } from "./ui";
import { SITE } from "../lib/site";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="wrap footer-inner">
                <p>
                    © {new Date().getFullYear()} {SITE.name}, {SITE.role}. Built with Next.js
                </p>
                <TextLink href="#top">Back to top</TextLink>
            </div>
        </footer>
    );
}
