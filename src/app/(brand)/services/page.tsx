import Link from "next/link";
import { type GlyphName, Icon } from "@/components/icons";
import { CtaBand, Faq, MkSection, Steps } from "@/components/marketing/kit";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo/seo";
import { CONTACT_EMAIL, EMAIL_CTA } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services by ECODrIx: websites, custom CRM, social media",
  description:
    "ECODrIx builds websites, online stores and custom CRM software, and runs social media for Indian businesses. Planned work, fixed timelines, one team.",
  path: "/services",
});

// Only services we deliver today (founder, 17 Dec 2026). No prices here: every quote is scoped per client.
const services: { icon: GlyphName; title: string; text: string; points: string[] }[] = [
  {
    icon: "globe",
    title: "Website development",
    text: "Business websites that load fast, read well on a phone and bring in enquiries.",
    points: ["Design and build", "SEO basics and Google setup", "WhatsApp and enquiry forms", "Hosting and upkeep"],
  },
  {
    icon: "shopping-bag",
    title: "Online stores",
    text: "E-commerce stores with catalogue, cart, UPI and card payments, and order tracking.",
    points: ["Product catalogue", "Razorpay payments", "Order and stock tracking", "Offers and schemes"],
  },
  {
    icon: "square-kanban",
    title: "Custom CRM and business software",
    text: "Software built around how your business works: leads, follow-ups, staff and reports in one place.",
    points: ["Lead and customer records", "Follow-up reminders", "Staff roles and access", "Reports you can read"],
  },
  {
    icon: "megaphone",
    title: "Social media management",
    text: "We plan, design, edit and post for you every week, and report what worked every month.",
    points: [
      "Monthly content calendar",
      "Reels, posters and carousels",
      "Instagram, Facebook, WhatsApp, YouTube",
      "Monthly report",
    ],
  },
  {
    icon: "workflow",
    title: "WhatsApp and Instagram automation",
    text: "Instant replies, comment-to-DM and follow-ups, so no enquiry waits for a person to be free.",
    points: ["Auto-replies on WhatsApp", "Instagram comment-to-DM", "Lead capture", "Follow-up messages"],
  },
];

const clients: { icon: GlyphName; label: string }[] = [
  { icon: "graduation-cap", label: "Coaching institutes and academies" },
  { icon: "stethoscope", label: "Clinics and wellness" },
  { icon: "building-2", label: "Real estate" },
  { icon: "store", label: "Retail, jewellery and D2C brands" },
  { icon: "briefcase", label: "Local and service businesses" },
];

const steps = [
  {
    title: "Talk",
    text: "Tell us what your business needs. We ask questions, look at what you have today and suggest what fits.",
  },
  {
    title: "Plan",
    text: "You get a written proposal: scope, timeline and price. Work starts only after you agree to it.",
  },
  {
    title: "Build and run",
    text: "We deliver in stages you can check, then support it. Monthly services come with a monthly report.",
  },
];

const faq = [
  {
    q: "How much does it cost?",
    a: "Every business needs something different, so we quote after a short call. You get the price in writing before any work starts.",
  },
  {
    q: "Do you work with businesses outside Andhra Pradesh?",
    a: "Yes. We work with businesses across India, mostly online. For shoots or on-site setup we can visit.",
  },
  {
    q: "Can I take just one service?",
    a: "Yes. Take one service, or combine them, for example a website with social media management.",
  },
  {
    q: "Who owns the website and content?",
    a: "You do. Your domain, your accounts and your content stay in your name. We work through access you give us, never your passwords.",
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* ── Intro ── */}
      <section data-tone="subtle" className="py-section bg-background pt-12! md:pt-16!">
        <div className="mx-auto w-full max-w-wrap px-gutter grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-accent">Services</p>
            <h1 className="mt-3 max-w-[18ch] text-[clamp(38px,5.4vw,60px)] leading-[1.04] tracking-[-0.035em]">
              We build it, set it up and run it for you.
            </h1>
            <p className="mt-6 max-w-[60ch] text-[clamp(16px,1.5vw,19px)] leading-relaxed">
              ECODrIx is a software and digital services company from Andhra Pradesh. We help Indian businesses get
              online, look professional and stop losing enquiries, with one team that plans, builds and stays with you.
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link href={EMAIL_CTA.href} className={buttonVariants({ size: "lg" })}>
                <Icon name="mail" size={16} variant="line" /> Get a proposal
              </Link>
            </div>
          </div>
          <figure className="self-end rounded-[16px] bg-surface p-7 shadow-[var(--shadow-card)] md:p-9">
            <figcaption className="text-sm font-semibold text-accent">Who we work with</figcaption>
            <ul className="mt-5 grid list-none gap-3.5">
              {clients.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-3 font-sans text-[16px]/6 font-medium text-foreground"
                >
                  <Icon name={c.icon} size={18} variant="duo" className="text-accent" />
                  {c.label}
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      {/* ── What we offer ── */}
      <MkSection
        id="offer"
        title="What we offer"
        lead="Take one service or combine them. Every project starts with a written proposal."
      >
        <ul className="grid list-none gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="flex flex-col rounded-xl bg-surface px-6 py-[26px] shadow-card">
              <span className="mb-[18px] grid size-11 place-items-center rounded-lg bg-accent-muted text-accent">
                <Icon name={s.icon} size={20} variant="duo" />
              </span>
              <h3 className="font-sans text-lg/6 font-[650] tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 font-sans text-[15px]/[1.6] text-muted-foreground">{s.text}</p>
              <ul className="mt-5 grid list-none gap-2 border-t border-border-soft pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 font-sans text-[14.5px]/[21px] font-medium">
                    <Icon name="check" size={15} strokeWidth={2.2} variant="line" className="mt-[3px] text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-xl bg-accent-muted px-6 py-[26px]">
            <div>
              <h3 className="font-sans text-lg/6 font-[650] tracking-[-0.01em]">Not sure what you need?</h3>
              <p className="mt-2 font-sans text-[15px]/[1.6] text-muted-foreground">
                Tell us about your business in a few lines. We&apos;ll suggest what fits, and what you can skip.
              </p>
            </div>
            <Link
              href={EMAIL_CTA.href}
              className="group mt-6 inline-flex items-center gap-1.5 font-sans text-[15px]/5 font-[650] text-accent hover:underline hover:underline-offset-3"
            >
              Ask us
              <Icon
                name="arrow-right"
                size={14}
                variant="line"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </li>
        </ul>
      </MkSection>

      {/* ── How we work ── */}
      <MkSection id="how" tone="subtle" title="How we work">
        <Steps items={steps} />
      </MkSection>

      {/* ── Questions ── */}
      <MkSection id="faq" title="Questions">
        <Faq items={faq} />
      </MkSection>

      {/* ── Contact ── */}
      <CtaBand
        title="Tell us what you need."
        lead={
          <p className="text-inherit">
            Email us with a line about your business. A person replies on IST working hours.
          </p>
        }
        actions={
          <Link href={EMAIL_CTA.href} className={buttonVariants({ size: "lg" })}>
            <Icon name="mail" size={16} variant="line" /> {CONTACT_EMAIL}
          </Link>
        }
      />
    </div>
  );
}
