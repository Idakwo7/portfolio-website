import Link from "next/link";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="font-mono text-sm tracking-widest">
              <span className="text-neon">/</span>idakwo
            </div>
            <p className="mt-3 max-w-xs text-sm text-mute text-pretty">
              {site.role} building end-to-end web products from {site.location}.
            </p>
          </div>

          <div className="flex gap-14">
            <div>
              <div className="mb-4 text-xs tracking-widest text-mute uppercase">Pages</div>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-mute transition-colors hover:text-neon">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-4 text-xs tracking-widest text-mute uppercase">Elsewhere</div>
              <ul className="space-y-2.5">
                {Object.entries(site.socials).map(([name, href]) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-sm text-mute capitalize transition-colors hover:text-neon"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="font-mono">Built with Next.js &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
