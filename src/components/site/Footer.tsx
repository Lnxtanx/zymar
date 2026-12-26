import { Phone, Mail, Globe, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SERVICES, SITE } from "@/data/seo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-offwhite/60 mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <img
              src="/zymar-logo.png"
              alt="Zymar Movers and Packers"
              width={510}
              height={150}
              className="mb-4 h-10 w-auto max-w-full sm:h-12"
            />
            <p className="text-sm text-foreground/65 leading-relaxed">
              India&apos;s premium movers &amp; packers. Moving India, one shift at a time.
            </p>
          </div>
          <div>
            <h4 className="text-red uppercase tracking-widest text-xs font-semibold mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-red" aria-hidden="true" />
                <a className="hover:text-red hover:underline" href={`tel:${SITE.phoneRaw}`}>Call Now</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-red" /> <a className="hover:text-red hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-red" /> <a className="hover:text-red hover:underline" href={`mailto:${SITE.founderEmail}`}>Founder: {SITE.founderEmail}</a>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={14} className="text-red" /> <a className="hover:text-red hover:underline" href={SITE.domain}>Visit Zymar</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-red" /> Haridwar, Uttarakhand
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-red uppercase tracking-widest text-xs font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-foreground/75">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$service"
                    params={{ service: s.slug }}
                    className="hover:text-red transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-red uppercase tracking-widest text-xs font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-foreground/75">
              <li>
                <Link to="/services" className="hover:text-red transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/packers-and-movers" className="hover:text-red transition-colors">
                  Cities We Serve
                </Link>
              </li>
              <li>
                <Link to="/routes" className="hover:text-red transition-colors">
                  Intercity Routes
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-red transition-colors">
                  Track Your Move
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-red transition-colors">
                  Moving Guides
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="hover:text-red transition-colors">
                  Get a Free Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-3 text-xs text-foreground/55">
          <p>© {new Date().getFullYear()} Zymar Movers &amp; Packers. All rights reserved.</p>
          <p className="font-medium text-foreground/70">
            &ldquo;Moving India, One Shift at a Time.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
