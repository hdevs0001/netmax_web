import {
  Activity,
  Boxes,
  Check,
  Cloud,
  Factory,
  FlaskConical,
  Gauge,
  Smartphone,
  Trophy,
  Workflow,
} from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { CountUp } from "@/components/ui/count-up";
import { Marquee } from "@/components/ui/marquee";
import { RevealGroup } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";
import { ExpertModal, VideoPlayer } from "@/components/products/product-video";
import { productsPage } from "@/data/products";

const heading =
  "font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance";
const eyebrow = "mb-5 text-xs font-semibold uppercase tracking-[0.18em]";
const section = "section-layer py-24 md:py-32 lg:py-40";

export function ProductsTrust() {
  const { trust } = productsPage;
  return (
    <section
      data-theme="light"
      className={`${section} overflow-hidden bg-mist-100`}
    >
      <div className="container-x">
        <p className={`${eyebrow} text-forest-700`}>01 · Trust</p>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <SplitHeading className={`${heading} text-forest-800`}>
            {trust.title}
          </SplitHeading>
          <div className="text-lg leading-relaxed text-ink/75">
            <p>{trust.intro}</p>
            <details className="mt-5 md:hidden">
              <summary className="cursor-pointer font-semibold text-forest-800">
                Read more
              </summary>
              <p className="mt-4">{trust.more}</p>
            </details>
            <p className="mt-5 hidden md:block">{trust.more}</p>
          </div>
        </div>
      </div>
      <div className="mt-16 flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee duration={30}>
          {trust.names.map((name) => (
            <span
              key={name}
              className="rounded-full border border-forest-800/15 bg-white px-8 py-5 font-display text-xl font-extrabold text-forest-800"
            >
              {name}
            </span>
          ))}
        </Marquee>
        <Marquee duration={35} reverse>
          {[...trust.names].reverse().map((name) => (
            <span
              key={name}
              className="rounded-full border border-forest-800/15 bg-white px-8 py-5 font-display text-xl font-extrabold text-forest-800"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
      <div className="container-x mt-16 grid gap-4 md:grid-cols-2">
        {trust.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-forest-800/10 bg-white p-7 shadow-card"
          >
            <p className="font-display text-5xl font-extrabold text-forest-800">
              {stat.text || <CountUp value={stat.value} />}
            </p>
            <p className="mt-3 leading-relaxed text-ink/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ProductsInsights() {
  const { insights } = productsPage;
  const icons = [Factory, Boxes, Workflow, Gauge, Activity, FlaskConical];
  return (
    <section
      data-theme="dark"
      className={`${section} bg-forest-900 text-white`}
    >
      <div className="container-x">
        <p className={`${eyebrow} text-leaf-300`}>02 · Insights</p>
        <SplitHeading className={`${heading} max-w-4xl text-white`}>
          {insights.title}
        </SplitHeading>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">
          {insights.intro}
        </p>
        <div className={`mt-14 grid gap-8 ${insights.videoId ? "lg:grid-cols-[1.1fr_.9fr]" : ""}`}>
          {insights.videoId && <VideoPlayer videoId={insights.videoId} playlist />}
          <div className="rounded-3xl border border-white/10 bg-forest-700/60 p-7 md:p-10">
            <h3 className="font-display text-2xl font-extrabold">
              How these technologies benefit top industries
            </h3>
            <RevealGroup as="ul" className="mt-8 grid gap-4 sm:grid-cols-2">
              {insights.industries.map((item, i) => {
                const Icon = icons[i];
                return (
                  <li
                    key={item}
                    data-reveal
                    className="flex items-start gap-3 leading-relaxed text-white/80"
                  >
                    <Icon className="mt-1 size-5 shrink-0 text-leaf-300" />
                    {item}
                  </li>
                );
              })}
            </RevealGroup>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-forest-800 p-7 sm:flex-row sm:items-center md:p-10">
          <p className="font-display text-2xl font-extrabold md:text-3xl">
            Save time. Speak to experts.
          </p>
          <ExpertModal />
        </div>
      </div>
    </section>
  );
}
export function ProductsDemo() {
  const { demo } = productsPage;
  return (
    <section
      data-theme="dark"
      className={`${section} bg-forest-900 text-white`}
    >
      <div className="container-x">
        <p className={`${eyebrow} text-leaf-300`}>04 · Demo</p>
        <div className="grid gap-8 lg:grid-cols-2">
          <SplitHeading className={`${heading} text-white`}>
            {demo.title}
          </SplitHeading>
          <p className="max-w-xl text-lg leading-relaxed text-white/70">
            {demo.intro}
          </p>
        </div>
        {demo.videoId && (
          <div className="mx-auto mt-14 max-w-5xl">
            <VideoPlayer videoId={demo.videoId} />
          </div>
        )}
      </div>
    </section>
  );
}
export function ProductsEngineering() {
  const { engineering } = productsPage;
  return (
    <section data-theme="light" className={`${section} bg-mist-100`}>
      <div className="container-x">
        <p className={`${eyebrow} text-forest-700`}>05 · Engineering</p>
        <SplitHeading className={`${heading} text-forest-800`}>
          {engineering.title}
        </SplitHeading>
        <p className="mt-6 text-lg leading-relaxed text-ink/70">
          {engineering.intro}
        </p>
        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
          {engineering.projects.map((project, i) => {
            const Icon = i === 0 ? FlaskConical : Workflow;
            return (
              <article
                key={project}
                data-reveal
                className="rounded-3xl border border-forest-800/10 bg-white p-8 shadow-card"
              >
                <Icon className="mb-8 size-9 text-forest-700" />
                <h3 className="font-display text-2xl font-bold leading-tight text-forest-800">
                  {project}
                </h3>
              </article>
            );
          })}
        </RevealGroup>
        <div className="mt-10 flex flex-wrap gap-3">
          {engineering.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-forest-800/15 px-4 py-2 text-sm font-medium text-forest-800"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProductsFeatures() {
  const { features } = productsPage;
  const icons = [Activity, Boxes, Cloud, Smartphone, Gauge, Workflow];
  return (
    <section
      data-theme="dark"
      className={`${section} bg-forest-900 text-white`}
    >
      <div className="container-x">
        <p className={`${eyebrow} text-leaf-300`}>06 · Features</p>
        <SplitHeading className={`${heading} max-w-3xl text-white`}>
          {features.title}
        </SplitHeading>
        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <article
                key={item.title}
                data-reveal
                className="rounded-3xl border border-white/10 bg-forest-700/60 p-8 transition-colors hover:bg-forest-700"
              >
                <Icon className="mb-10 size-8 text-leaf-300" />
                <h3 className="font-display text-2xl font-bold leading-tight">
                  {item.title}
                </h3>
                <p className="mt-4 leading-relaxed text-white/70">
                  {item.text}
                </p>
              </article>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
export function ProductsRecognition() {
  const { awards } = productsPage;
  return (
    <section data-theme="light" className={`${section} bg-paper`}>
      <div className="container-x">
        <p className={`${eyebrow} text-forest-700`}>Recognition</p>
        <div className="grid gap-8 lg:grid-cols-2">
          <SplitHeading className={`${heading} text-forest-800`}>
            {awards.title}
          </SplitHeading>
          <p className="max-w-xl text-lg leading-relaxed text-ink/70">
            {awards.intro}
          </p>
        </div>
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2">
          {awards.items.map((item) => (
            <article
              key={item.title}
              data-reveal
              className="rounded-3xl border border-forest-800/10 bg-white p-8 shadow-card md:p-10"
            >
              <Trophy className="mb-8 size-10 text-forest-700" />
              <h3 className="font-display text-2xl font-extrabold leading-tight text-forest-800">
                {item.title}
              </h3>
              <ul className="mt-6 flex flex-col gap-3">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 leading-relaxed text-ink/75"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-forest-700" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
export function ProductsBenefits() {
  const { benefits } = productsPage;
  return (
    <section
      data-theme="dark"
      className={`${section} bg-forest-800 text-white`}
    >
      <div className="container-x">
        <p className={`${eyebrow} text-leaf-300`}>07 · Benefits</p>
        <SplitHeading className={`${heading} max-w-3xl text-white`}>
          {benefits.title}
        </SplitHeading>
        <RevealGroup
          as="ul"
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.items.map((item) => (
            <li
              key={item}
              data-reveal
              className="flex items-start gap-4 rounded-3xl border border-white/10 bg-forest-700/60 p-6 font-display text-lg font-bold"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-forest-900">
                <Check className="size-5" />
              </span>
              {item}
            </li>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
export function ProductsProcess() {
  const { process } = productsPage;
  return (
    <section data-theme="light" className={`${section} bg-mist-100`}>
      <div className="container-x">
        <p className={`${eyebrow} text-forest-700`}>08 · Process</p>
        <SplitHeading className={`${heading} text-forest-800`}>
          {process.title}
        </SplitHeading>
        <p className="mt-6 text-lg leading-relaxed text-ink/70">
          {process.intro}
        </p>
        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <article
              key={step.title}
              data-reveal
              className="flex min-h-64 flex-col rounded-3xl border border-forest-800/10 bg-white p-7 shadow-card"
            >
              <span className="font-display text-3xl font-extrabold text-forest-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-auto pt-10 font-display text-2xl font-extrabold text-forest-800">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/75">{step.text}</p>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
export function ProductsFaq() {
  const { faq } = productsPage;
  return (
    <section data-theme="light" className={`${section} bg-paper`}>
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={`${eyebrow} text-forest-700`}>
            Frequently asked questions
          </p>
          <SplitHeading className={`${heading} text-forest-800`}>
            {faq.title}
          </SplitHeading>
        </div>
        <div className="border-t border-forest-800/20">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-forest-800/20 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-bold text-forest-800 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-forest-800/20 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-2 pt-4 leading-relaxed text-ink/75">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProductsContact() {
  const { contact } = productsPage;
  return (
    <section
      id="contact"
      data-theme="light"
      className={`${section} bg-mist-100`}
    >
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={`${eyebrow} text-forest-700`}>Start a conversation</p>
          <SplitHeading className={`${heading} text-forest-800`}>
            {contact.title}
          </SplitHeading>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">
            {contact.description}
          </p>
          <a
            href="tel:+918699644644"
            className="mt-8 inline-flex rounded-full bg-ember-500 px-6 py-4 font-semibold text-forest-900"
          >
            Call +91 8699 644 644
          </a>
        </div>
        <div>
          <p className="mb-4 rounded-2xl border border-forest-800/15 p-4 text-sm font-medium text-forest-800">
            {contact.note}
          </p>
          <EnquiryForm variant="automation" />
        </div>
      </div>
    </section>
  );
}
