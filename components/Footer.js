import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="plank-seam" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <h3 className="font-display text-xl font-700">{siteConfig.name}</h3>
          <p className="mt-1 font-hand text-lg text-sun">by {siteConfig.parentCompany}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">{siteConfig.description}</p>
        </div>

        <div>
          <h4 className="font-display text-sm font-700 uppercase tracking-wide text-sky">
            Visit the workshop
          </h4>
          <address className="mt-3 space-y-0.5 text-sm not-italic text-paper/80">
            <p>{siteConfig.location.line1}</p>
            <p>{siteConfig.location.line2}</p>
            <p>{siteConfig.location.line3}</p>
          </address>
        </div>

        <div>
          <h4 className="font-display text-sm font-700 uppercase tracking-wide text-sky">
            Get in touch
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-paper/80">
            <li>
              <a className="focus-ring hover:text-sun" href={`https://wa.me/${siteConfig.contact.whatsapp}`}>
                {siteConfig.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a className="focus-ring hover:text-sun" href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </li>
            {siteConfig.social.facebook && (
              <li>
                <a
                  className="focus-ring hover:text-sun"
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/50">
        © {new Date().getFullYear()} {siteConfig.name}, a brand of {siteConfig.parentCompany}. All rights reserved.
      </div>
    </footer>
  );
}
