import { site } from "@/lib/data";
import EnquiryForm from "./EnquiryForm";

export default function FinalCTA() {
  return (
    <section id="contact" className="scroll-mt-24 border-t-4 border-ink bg-flame py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-4 inline-block bg-ink px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-signal">
            Let&apos;s work together
          </p>
          <h2 className="font-display text-5xl uppercase leading-[0.92] text-ink sm:text-7xl">
            Ready to make your brand stand out?
          </h2>
          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-ink/85">
            Book a free consultation. We&apos;ll look at your current presence,
            tell you honestly what we&apos;d fix first, and map the fastest
            route to more enquiries.
          </p>
          <ul className="mt-8 space-y-3 font-bold text-ink">
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>{" "}
              <span className="text-sm font-extrabold uppercase">(EDIT ME)</span>
            </li>
            <li>
              Phone:{" "}
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">
                {site.phone}
              </a>{" "}
              <span className="text-sm font-extrabold uppercase">(EDIT ME)</span>
            </li>
            <li>
              Location: {site.location}{" "}
              <span className="text-sm font-extrabold uppercase">(EDIT ME)</span>
            </li>
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
