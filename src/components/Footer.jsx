import { Link } from "react-router-dom";
import { links, profile, whatsappHref } from "../constants";
import { servicePages } from "../constants/services";
import { doors, devoraxPages } from "../constants/doors";
import { guides } from "../constants/guides";
import { analyticsEnabled, openPrivacyChoices, track } from "../utils/analytics";
import { Icon, Magnetic, InlineLink } from "./shared";

const explore = [
  { label: "Work", to: "/work" },
  { label: "Builds", to: "/builds" },
  { label: "Services", to: "/services" },
  { label: "Guides", to: "/guides" },
  { label: "Stack", to: "/#stack" },
  { label: "Process", to: "/#process" },
  { label: "Experience", to: "/#experience" },
  { label: "Reviews", to: "/#testimonials" },
  { label: "FAQ", to: "/#faq" },
];
/* The pages thedevorax.tech owns for each offer, linked straight at their
   URLs (the old /services pages here redirect to them). */
const offers = [doors.audit, doors.lovable, doors.sharetribe, doors.marketplace];
const socials = [
  { label: "WhatsApp", href: whatsappHref("/"), track: true },
  { label: "Email", href: links.email },
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "X", href: links.x },
  { label: "Fiverr", href: links.fiverr },
  { label: "Upwork", href: links.upwork },
  { label: "PeoplePerHour", href: links.peopleperhour },
  { label: "Freelancer.com", href: links.freelancer },
  { label: "DevoraX", href: links.devorax },
];

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-line">
    {/* oversized wordmark bleeding off the bottom edge — an editorial sign-off
        that costs one element and makes the page feel finished */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[3vw] left-1/2 w-full -translate-x-1/2 select-none text-center font-display text-[22vw] font-bold leading-none tracking-tighter text-ink/[0.035]"
    >
      DevoraX
    </span>

    <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-20 sm:px-10">
      <div className="flex flex-col justify-between gap-14 lg:flex-row">
        <div className="max-w-md">
          <p className="mono-label text-acid">// let's build something</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
            Ready when <br /> you are.
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
            Thirty minutes, no pitch deck. You'll leave knowing whether an audit makes
            sense, what it costs, and the{" "}
            <InlineLink href={devoraxPages.pricing}>published price range</InlineLink> for the
            work.
          </p>
          <Magnetic>
            <a
              href={links.booking}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="group relative mt-7 inline-flex min-h-[48px] items-center gap-2 overflow-hidden rounded-full bg-acid px-6 font-mono text-[13px] font-semibold uppercase tracking-wider text-night shadow-glow-sm transition-shadow hover:shadow-glow"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-[300%]"
              />
              <Icon name="calendar" className="relative h-4 w-4" strokeWidth={2} />
              <span className="relative">Book a call</span>
            </a>
          </Magnetic>
        </div>

        <div className="flex flex-wrap gap-12 sm:gap-16">
          {/* Guides stack under Services: a fourth column doesn't fit beside
              the CTA at lg and wraps Connect onto a row of its own. */}
          <div className="flex flex-col gap-12">
            <nav aria-label="Services">
              <p className="mono-label text-faint">Services</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {offers.map((d) => (
                  <li key={d.url}>
                    <a
                      href={d.url}
                      data-cursor="button"
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-acid"
                    >
                      <span className="h-px w-0 bg-acid transition-all duration-300 group-hover:w-4" />
                      {d.name}
                    </a>
                  </li>
                ))}
                {servicePages.map((sv) => (
                  <li key={sv.slug}>
                    <Link
                      to={`/services/${sv.slug}`}
                      data-cursor="button"
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-acid"
                    >
                      <span className="h-px w-0 bg-acid transition-all duration-300 group-hover:w-4" />
                      {sv.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {/* Every guide on every page, like the services: on a young domain
                a guide linked only from /guides waited weeks for a first crawl
                ("Discovered – currently not indexed", Oct 2026). */}
            <nav aria-label="Guides">
              <p className="mono-label text-faint">Guides</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to={`/guides/${g.slug}`}
                      data-cursor="button"
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-acid"
                    >
                      <span className="h-px w-0 bg-acid transition-all duration-300 group-hover:w-4" />
                      {g.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <nav aria-label="Footer">
            <p className="mono-label text-faint">Explore</p>
            <ul className="mt-5 flex flex-col gap-3.5">
              {explore.map((n) => (
                <li key={n.label}>
                  <Link
                    to={n.to}
                    data-cursor="button"
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-acid"
                  >
                    <span className="h-px w-0 bg-acid transition-all duration-300 group-hover:w-4" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mono-label text-faint">Connect</p>
            <ul className="mt-5 flex flex-col gap-3.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={s.track ? () => track("whatsapp_click", { placement: "footer" }) : undefined}
                    data-cursor="button"
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-acid"
                  >
                    {s.label}
                    <Icon
                      name="arrowUpRight"
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* The quotable who-is-he paragraph, on every page. Same text as the
          Person description in the schema and the top of llms.txt, so an
          engine that reads any one of them gets identical facts. */}
      <p className="mt-16 max-w-3xl text-[13px] leading-relaxed text-faint">{profile.bio}</p>

      {/* sm:pr-20 keeps "Back to top" clear of the floating WhatsApp button,
          which sits over this corner at the bottom of every page. */}
      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-faint sm:flex-row sm:pr-20">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.company}
        </p>
        <div className="flex items-center gap-5">
          <p className="hidden sm:block">Built with React · Framer Motion · Tailwind</p>
          {/* Withdrawing consent has to be as easy as giving it: this reopens
              the analytics banner. Build-time flag, so SSR and client agree. */}
          {analyticsEnabled && (
            <button
              type="button"
              onClick={openPrivacyChoices}
              data-cursor="button"
              className="uppercase tracking-wide transition-colors hover:text-acid"
            >
              Privacy choices
            </button>
          )}
          <a
            href="#hero"
            data-cursor="button"
            className="inline-flex items-center gap-1.5 uppercase tracking-wide transition-colors hover:text-acid"
          >
            Back to top
            <Icon name="arrowDown" className="h-3.5 w-3.5 rotate-180" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
