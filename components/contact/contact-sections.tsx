import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { CountUp } from "@/components/ui/count-up";
import { RevealGroup } from "@/components/ui/reveal";
import { RollingButton } from "@/components/ui/rolling-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { contactPage } from "@/data/contact";
import { site } from "@/data/site";
import {
  ContactMap,
  CopyContact,
  ContactAboutText,
  DemoModal,
} from "./contact-interactions";

const heading =
  "font-display text-[length:var(--text-h2)] font-bold leading-[1.02] tracking-[-0.03em] text-balance";
const eyebrow =
  "mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500";

export function ContactHero() {
  return (
    <section
      data-theme="dark"
      className="relative overflow-hidden bg-forest-900 pb-32 pt-36 text-white md:pb-40 md:pt-48"
    >
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div>
          <p className={eyebrow}>✦ Contact · Chandigarh · Since 2001</p>
          <SplitHeading
            as="h1"
            className="max-w-3xl font-display text-[length:var(--text-h1)] font-bold leading-[.98] tracking-[-0.03em]"
          >
            Get <span className="text-leaf-500">in touch</span> with Netmax
            Technologies.
          </SplitHeading>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {contactPage.hero}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <RollingButton href={site.phoneHref} magnetic icon="phone">
              Call Us
            </RollingButton>
            <RollingButton
              href={contactPage.directions}
              variant="secondary-dark"
              external
            >
              Get Directions
            </RollingButton>
          </div>
        </div>
        <div
          className="contact-visual relative mx-auto flex aspect-[1.12] w-full max-w-xl items-center justify-center rounded-[2rem] border border-leaf-300/20 bg-forest-800 p-8"
          aria-label="Netmax Technologies is located in Sector 34A, Chandigarh"
        >
          <div
            className="contact-map-grid absolute inset-5 rounded-3xl"
            aria-hidden="true"
          />
          <div className="relative flex size-28 items-center justify-center rounded-full border border-leaf-500/40 bg-forest-700 shadow-card">
            <span className="contact-ripple absolute inset-0 rounded-full border border-leaf-500" />
            <MapPin className="size-12 text-leaf-300" aria-hidden="true" />
          </div>
          <div className="absolute left-3 top-10 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-sm font-semibold text-forest-900 shadow-card md:left-0">
            <Phone className="size-4 text-forest-700" />
            +91-8699-644-644
          </div>
          <div className="absolute bottom-12 right-2 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-sm font-semibold text-forest-900 shadow-card md:right-0">
            <Mail className="size-4 text-forest-700" />
            mail@netmaxtech.com
          </div>
          <div className="absolute bottom-5 left-4 hidden items-center gap-3 rounded-2xl border border-white/20 bg-forest-700 px-4 py-3 text-sm font-semibold text-white md:flex">
            <MapPin className="size-4 text-leaf-300" />
            Sector 34A, Chandigarh
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuickContacts() {
  const cards = [
    {
      icon: Phone,
      label: "Call us",
      value: site.phone,
      href: site.phoneHref,
      action: "Call now",
      copy: site.phone,
    },
    {
      icon: Mail,
      label: "Email us",
      value: site.email,
      href: `mailto:${site.email}`,
      action: "Write to us",
      copy: site.email,
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: contactPage.address,
      href: contactPage.directions,
      action: "Get directions",
    },
  ];
  return (
    <section data-theme="light" className="bg-mist-100 pb-8">
      <div className="container-x relative -top-16 -mb-16">
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.label}
              data-reveal
              className="rounded-3xl border border-forest-800/10 bg-white p-7 shadow-card md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-full bg-leaf-500/20 text-forest-800">
                  <card.icon className="size-5" aria-hidden="true" />
                </span>
                {card.copy && (
                  <CopyContact value={card.copy} label={card.label} />
                )}
              </div>
              <h2 className="mt-6 font-display text-xl font-bold text-forest-800">
                {card.label}
              </h2>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-ink/70">
                {card.value}
              </p>
              <a
                href={card.href}
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-forest-800 underline-offset-4 hover:underline"
                {...(card.label === "Visit us"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {card.action}
                <ArrowUpRight className="size-4" />
              </a>
            </article>
          ))}
        </RevealGroup>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-800">
          <span className="size-2 rounded-full bg-leaf-500" />
          {contactPage.response}
        </p>
      </div>
    </section>
  );
}

export function ContactDetails() {
  return (
    <section
      id="contact"
      data-theme="light"
      className="bg-mist-100 py-24 md:py-32"
    >
      <div className="container-x">
        <p className={eyebrow}>01 · Reach us</p>
        <div className="grid gap-7 lg:grid-cols-2 lg:gap-20">
          <SplitHeading className={`${heading} text-forest-800`}>
            Get in touch for training courses in Chandigarh.
          </SplitHeading>
          <p className="max-w-xl text-lg leading-relaxed text-ink/70">
            {contactPage.intro}
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="order-2 flex flex-col gap-6 lg:order-1">
            <div className="rounded-3xl border border-forest-800/10 bg-white p-8 shadow-card">
              <div className="flex items-center gap-3 text-forest-800">
                <MapPin className="size-6" />
                <h3 className="font-display text-2xl font-bold">Our address</h3>
              </div>
              <address className="mt-5 text-base not-italic leading-relaxed text-ink/75">
                {contactPage.address}
                <br />
                Mail:{" "}
                <a className="underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <br />
                Ph.{" "}
                <a className="underline" href={site.phoneHref}>
                  {site.phone}
                </a>
              </address>
              <div className="mt-6">
                <RollingButton
                  href={contactPage.directions}
                  variant="secondary-light"
                  external
                >
                  Location
                </RollingButton>
              </div>
            </div>
            <ContactMap />
          </div>
          <div className="order-1 rounded-3xl bg-forest-800 p-6 text-white md:p-9 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-300">
              Let’s talk
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold">
              Request a free demo.
            </h3>
            <p className="mb-6 mt-3 leading-relaxed text-white/70">
              Tell us what you’re looking for and let’s take the next step
              together.
            </p>
            <EnquiryForm variant="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactAbout() {
  const stats = [
    { value: 25, suffix: "+", label: "years since 2001" },
    {
      value: 3,
      suffix: "",
      label: "industries served: defence, automobile, manufacturing",
    },
    { value: 11, suffix: "+", label: "R&D products" },
    { value: 11, suffix: "", label: "training areas" },
  ];
  return (
    <section data-theme="light" className="bg-mist-100 py-24 md:py-32 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={eyebrow}>03 · About</p>
          <SplitHeading className={`${heading} text-forest-800`}>
            About Netmax.
          </SplitHeading>
          <ContactAboutText />
          <a
            href="/"
            className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-forest-800 underline underline-offset-4"
          >
            Learn more <ArrowUpRight className="size-4" />
          </a>
        </div>
        <RevealGroup className="grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div
              data-reveal
              key={stat.label}
              className="flex min-h-44 flex-col justify-between rounded-3xl border border-forest-800/10 bg-white p-6 shadow-card md:p-8"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-forest-800">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-5 text-sm font-medium leading-relaxed text-ink/70">
                {stat.label}
              </p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function ContactClosing() {
  return (
    <section
      data-theme="dark"
      className="bg-forest-800 py-24 text-white md:py-32"
    >
      <div className="container-x flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div>
          <Sparkles className="mb-8 size-9 text-leaf-300" aria-hidden="true" />
          <SplitHeading className="max-w-4xl font-display text-[clamp(3rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.03em]">
            Let’s build your <span className="text-leaf-500">future.</span>
          </SplitHeading>
        </div>
        <DemoModal />
      </div>
    </section>
  );
}
