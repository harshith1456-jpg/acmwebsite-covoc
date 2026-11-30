import { ContactForm } from "@/components/home/contact-form";
import { CopyEmailButton } from "@/components/home/copy-email-button";
import { Icon } from "@/components/home/icon";
import { SocialIcon } from "@/components/home/social-icon";
import { CAMPUS_MAP_URL, CHAPTER, SOCIAL_LINKS } from "@/constants/home";
import { GLASS } from "@/lib/glass";
import { cn } from "@/lib/utils";
import { TITLE } from "@/lib/type";

/**
 * Open layout: who to write to on the left, and on the right a form of
 * underlined fields on a pane of blue-tinted frosted glass.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="blueprint relative scroll-mt-20 bg-page text-ink"
    >
      <div className="mx-auto grid max-w-[var(--site-w,1440px)] gap-16 px-5 py-20 max-md:gap-12 max-md:py-16 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-[60px] lg:py-28">
        <div className="flex flex-col lg:col-span-6">
          <h2
            id="contact-title"
            data-enter="lines"
            className={TITLE}
          >
            {/* "Grow with our" kept on one line on laptops and up; the column
                takes the empty sixth track beside the form to make room */}
            <span className="block lg:whitespace-nowrap">Grow with our</span>
            <span className="block">community</span>
          </h2>
          <p data-enter="rise" className="mt-6 max-w-[40ch] text-[17px] leading-[1.6] text-ink/70 lg:text-[18px]">
            Curious about joining, an event, or working with us? Write in and someone from the team will get back to
            you.
          </p>

          <div data-enter="rise" className="mt-12 lg:mt-auto lg:pt-16">
            <a
              href={`mailto:${CHAPTER.email}`}
              className="group inline-flex items-center gap-2 font-display text-[clamp(28px,2.8vw,44px)] leading-none max-md:text-[24px] tracking-[-0.02em]"
            >
              <span className="underline decoration-ink/24 decoration-[0.05em] underline-offset-[0.2em] transition-colors group-hover:decoration-ink">
                {CHAPTER.email}
              </span>
              <Icon name="arrowUpRight" className="size-[0.7em] shrink-0 text-ink/74 group-hover:text-ink" />
            </a>
            <div className="mt-5">
              <CopyEmailButton
                email={CHAPTER.email}
                className="border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white"
              />
            </div>

            <ul className="mt-10 flex gap-6" aria-label="Follow us">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="-m-2.5 inline-flex p-2.5 text-ink/76 transition-colors hover:text-ink"
                  >
                    <SocialIcon name={link.label} className="size-7" />
                    <span className="sr-only">{link.label} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={CAMPUS_MAP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[15px] text-ink/64 hover:text-ink lg:text-[16px]"
            >
              <Icon name="mapPin" className="size-4 shrink-0" />
              {CHAPTER.location}
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>

        {/* The form sits on a pane of frosted glass */}
        <div data-enter="rise" className="lg:col-span-6 lg:col-start-7">
          <div className={cn(GLASS, "rounded-[28px] p-6 sm:p-9 lg:p-12")}>
            <h3 className="font-display text-[22px] tracking-[-0.02em] lg:text-[26px]">Send a message</h3>
            <div className="mt-8 lg:mt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
