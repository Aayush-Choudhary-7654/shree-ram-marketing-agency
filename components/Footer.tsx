import Image from "next/image";
import { navLinks, services, site } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.svg"
              alt="Shree Ram Marketing Agency logo"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border-[3px] border-flame object-cover"
            />
            <p className="font-display text-3xl uppercase leading-none">
              Shree Ram
              <span className="block text-lg text-flame">Marketing Agency</span>
            </p>
          </div>
          <p className="mt-4 leading-relaxed text-paper/70">
            Bold creative, sharp strategy and marketing that turns attention
            into customers for small businesses, startups and established
            brands.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-display text-xl uppercase text-signal">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-bold text-paper/85 hover:text-flame">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-xl uppercase text-signal">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.number}>
                <a href="#services" className="font-bold text-paper/85 hover:text-flame">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl uppercase text-signal">Contact</h3>
          <ul className="mt-4 space-y-2.5 font-bold text-paper/85">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-flame">
                {site.email}
              </a>{" "}
              <span className="text-xs uppercase text-paper/50">(EDIT ME)</span>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-flame">
                {site.phone}
              </a>{" "}
              <span className="text-xs uppercase text-paper/50">(EDIT ME)</span>
            </li>
            <li>
              {site.location}{" "}
              <span className="text-xs uppercase text-paper/50">(EDIT ME)</span>
            </li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-paper/40 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider hover:border-flame hover:text-flame"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-paper/50">
            Social links are placeholders — EDIT ME in lib/data.ts.
          </p>
        </div>
      </div>

      <div className="border-t border-paper/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-paper/60 sm:px-6 lg:px-8">
          <p>© {year} {site.name}. All rights reserved.</p>
          <a href="#home" className="font-extrabold uppercase tracking-wider text-paper/80 hover:text-flame">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
