import Link from "next/link";
import { type GlyphName, Icon } from "@/components/icons";
import { CtaBand, Faq, MkSection } from "@/components/marketing/kit";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo/seo";
import { CONTACT_EMAIL, EMAIL_CTA } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services by ECODrIx: websites, custom CRM, social media",
  description:
    "ECODrIx builds websites, online stores, custom CRM and ERP software and AI voice agents, runs social media and sets up WhatsApp and Instagram automation.",
  path: "/services",
});

type Service = {
  id: string;
  icon: GlyphName;
  title: string;
  text: string;
  points: string[];
  bestFor: string;
  where: string;
  includes: string[];
  receive: string[];
  /** Deeper breakdown, shown under the block. */
  groups?: { title: string; items: string[] }[];
};

// Only services we deliver today (founder, 17 Dec 2026). No prices here: every quote is scoped per client.
const services: Service[] = [
  {
    id: "websites",
    icon: "globe",
    title: "Website development",
    text: "Business websites that load fast, read well on a phone and bring in enquiries.",
    points: ["Design and build", "SEO basics and Google setup", "WhatsApp and enquiry forms", "Hosting and upkeep"],
    bestFor: "Businesses with no website, or one that is slow, outdated or brings no enquiries.",
    where: "Your own domain, on phones and computers",
    includes: [
      "Page plan and written content, done with you",
      "Custom design in your brand colours, built for phones first",
      "Enquiry forms, WhatsApp button and click-to-call",
      "Google Search Console, sitemap and page titles set up",
      "Speed and security checks before launch",
      "Domain, hosting and SSL set up in your name",
    ],
    receive: [
      "A live website on your own domain",
      "Admin access to update text, images and blog posts",
      "A short handover walkthrough",
      "Support after launch for fixes and small changes",
    ],
    groups: [
      {
        title: "Types of websites",
        items: [
          "Business and company websites",
          "Landing pages for ads and launches",
          "Coaching, clinic and service websites",
          "Portfolio and personal brand sites",
          "Blogs and news sites",
          "Websites in English, Telugu, Hindi and more",
        ],
      },
      {
        title: "Planning and content",
        items: [
          "A look at your current site and competitors",
          "Page list and site map",
          "Written content for every page",
          "Photos, icons and graphics chosen or made",
        ],
      },
      {
        title: "Design",
        items: [
          "Custom design, no ready-made templates",
          "Your logo, colours and fonts",
          "Built for phones first, then desktop",
          "Easy-to-read layout with clear buttons",
        ],
      },
      {
        title: "Features",
        items: [
          "Enquiry and contact forms",
          "WhatsApp chat and click-to-call",
          "Appointment and booking forms",
          "Blog, gallery and testimonials",
          "Google Maps and reviews",
          "Leads sent to your email, WhatsApp or CRM",
        ],
      },
      {
        title: "Search, speed and security",
        items: [
          "Page titles, descriptions and sitemap",
          "Google Search Console and Analytics",
          "Google Business Profile setup",
          "Fast loading and compressed images",
          "SSL, backups and security checks",
        ],
      },
      {
        title: "After launch",
        items: [
          "Fixes and small changes",
          "Content and image updates",
          "Domain and hosting renewals tracked",
          "New pages and features when you grow",
        ],
      },
    ],
  },
  {
    id: "stores",
    icon: "shopping-bag",
    title: "Online stores",
    text: "E-commerce stores with catalogue, cart, UPI and card payments, and order tracking.",
    points: ["Product catalogue", "Razorpay payments", "Order and stock tracking", "Offers and schemes"],
    bestFor: "Shops and brands that want to sell online from their own store, not only on marketplaces.",
    where: "Your own domain, with payments into your own Razorpay account",
    includes: [
      "Product catalogue with categories, variants and images",
      "Cart and checkout with UPI, cards and netbanking through Razorpay",
      "Order, stock and customer management",
      "Coupons, offers and savings schemes",
      "Order updates to customers on WhatsApp or email",
      "GST-ready invoices",
    ],
    receive: [
      "A live store on your own domain",
      "An admin panel for products, orders and customers",
      "Payments straight into your Razorpay account",
      "Training for you and your staff",
    ],
    groups: [
      {
        title: "Types of stores",
        items: [
          "Fashion, jewellery and lifestyle",
          "Food, grocery and home products",
          "Health, wellness and beauty",
          "Courses, e-books and digital products",
          "B2B and wholesale catalogues",
        ],
      },
      {
        title: "Catalogue",
        items: [
          "Categories, filters and search",
          "Sizes, colours and other variants",
          "Multiple photos and videos per product",
          "Bulk upload from Excel",
          "Stock shown live to buyers",
        ],
      },
      {
        title: "Checkout and payments",
        items: [
          "UPI, cards, netbanking and wallets",
          "Cash on delivery if you want it",
          "Coupons, combos and festival offers",
          "Savings schemes and gift vouchers",
          "GST invoices sent automatically",
        ],
      },
      {
        title: "Orders and delivery",
        items: [
          "Order dashboard with status tracking",
          "Shipping charges by area or weight",
          "Courier partner hand-off",
          "Returns and refunds handling",
          "Order updates on WhatsApp and email",
        ],
      },
      {
        title: "Customers and marketing",
        items: [
          "Customer accounts and order history",
          "Wishlist and abandoned-cart reminders",
          "Reviews and ratings",
          "Product feeds for Google and Meta",
        ],
      },
      {
        title: "After launch",
        items: [
          "Sales and stock reports",
          "Staff accounts with limited access",
          "Fixes, updates and new features",
          "Help adding products and offers",
        ],
      },
    ],
  },
  {
    id: "crm",
    icon: "square-kanban",
    title: "Custom CRM, ERP and business software",
    text: "Software built around how your business works: leads, sales, stock, billing, staff and reports in one place.",
    points: [
      "CRM for leads and customers",
      "ERP for stock, billing and staff",
      "Roles and access for your team",
      "Reports you can read",
    ],
    bestFor: "Teams tracking leads in notebooks, Excel or WhatsApp chats, where follow-ups get missed.",
    where: "Online, on phone and laptop, for your whole team",
    includes: [
      "We study how your team works today, step by step",
      "Lead and customer records with full history",
      "Pipelines and stages that match how you sell",
      "Follow-up reminders and task lists for staff",
      "Roles, so each person sees only what they need",
      "Reports on leads, sales and staff work",
    ],
    receive: [
      "Software your team logs in to from phone or laptop",
      "Your existing data moved in from Excel or sheets",
      "Training for your team",
      "Ongoing support and improvements",
    ],
    groups: [
      {
        title: "CRM: leads and customers",
        items: [
          "Leads from website, WhatsApp, calls and walk-ins",
          "Customer records with full history",
          "Sales pipeline and stages",
          "Follow-up reminders and tasks",
          "Quotes and proposals",
        ],
      },
      {
        title: "ERP: run the business",
        items: [
          "Inventory and stock across branches",
          "Purchase orders and suppliers",
          "Billing, invoices and GST",
          "Payments and dues tracking",
          "Accounts and expense records",
        ],
      },
      {
        title: "People and operations",
        items: [
          "Staff roles and access",
          "Attendance and leave",
          "Payroll inputs",
          "Tasks and approvals",
          "Multi-branch setup",
        ],
      },
      {
        title: "Reports and connections",
        items: [
          "Dashboards for sales, stock and staff",
          "Export to Excel and PDF",
          "WhatsApp and email alerts",
          "Payment gateway and Tally-friendly exports",
          "Your old data moved in",
        ],
      },
    ],
  },
  {
    id: "social",
    icon: "megaphone",
    title: "Social media management",
    text: "We plan, design, edit and post for you every week, and report what worked every month.",
    points: [
      "Monthly content calendar",
      "Reels, posters and carousels",
      "Instagram, Facebook, WhatsApp, YouTube",
      "Monthly report",
    ],
    bestFor: "Owners who know they should post regularly but have no time or team to do it.",
    where: "Instagram, Facebook, WhatsApp Channel and Status, YouTube Shorts",
    includes: [
      "A monthly content calendar: topic, format and day for every post",
      "Reel topics and short scripts before you record",
      "Reel editing from your phone videos: subtitles, music, hook and call to action",
      "Custom posters and carousels for each post, in your brand",
      "Captions and hashtags, posted on fixed days every week",
      "Instagram, Facebook, WhatsApp Channel and Status, YouTube Shorts",
    ],
    receive: [
      "Regular posts without chasing anyone",
      "Your approval before anything goes live",
      "A monthly report: reach, followers, top posts and enquiries",
      "Next month's plan with every report",
    ],
    groups: [
      {
        title: "Planning and strategy",
        items: [
          "Review of your current profiles",
          "Content pillars for your audience",
          "Monthly content calendar for your approval",
          "Festival, launch and offer dates planned ahead",
          "Reel topics and short scripts",
        ],
      },
      {
        title: "Reels and video",
        items: [
          "Editing from your phone videos",
          "Strong opening hook in the first seconds",
          "Subtitles, music and branded cover",
          "Clear call to action at the end",
          "Cut for Reels, Shorts and Status",
        ],
      },
      {
        title: "Posters and carousels",
        items: [
          "Custom design for each post, no templates",
          "Your logo, colours and fonts every time",
          "Posters for announcements, dates and offers",
          "Carousels for tips, guides and step-by-step posts",
          "Sizes made for feed, story and Status",
        ],
      },
      {
        title: "Stories and captions",
        items: [
          "Regular stories: reminders, polls, reposts",
          "Captions written in your voice",
          "Researched hashtags",
          "English, Telugu or mixed, as you prefer",
        ],
      },
      {
        title: "Posting and channels",
        items: [
          "Posted on fixed days every week",
          "Instagram and Facebook together",
          "WhatsApp Channel posts, Status files ready to share",
          "YouTube Shorts",
          "Profile bio, highlights and links set up",
        ],
      },
      {
        title: "Growth and reporting",
        items: [
          "Instagram comment-to-DM for enquiries",
          "Targeted Meta ads when you are ready",
          "Monthly report: reach, followers, top posts, enquiries",
          "What worked, what didn't, and next month's plan",
        ],
      },
    ],
  },
  {
    id: "automation",
    icon: "workflow",
    title: "WhatsApp and Instagram automation",
    text: "Instant replies, comment-to-DM and follow-ups, so no enquiry waits for a person to be free.",
    points: ["Auto-replies on WhatsApp", "Instagram comment-to-DM", "Lead capture", "Follow-up messages"],
    bestFor: "Businesses getting enquiries on WhatsApp and Instagram faster than they can reply.",
    where: "WhatsApp and Instagram, on your own business number and account",
    includes: [
      "Official WhatsApp Business API setup on your number",
      "Instant replies with prices, details or brochures",
      "Instagram comment-to-DM: a keyword comment gets an instant DM",
      "Every enquiry saved as a lead, with name and number",
      "Follow-up messages and reminders on a schedule",
      "Hand-over to a person when the customer needs one",
    ],
    receive: [
      "Replies that go out day and night",
      "One list of every enquiry, from every channel",
      "Message templates approved by Meta",
      "Support to change replies as your offers change",
    ],
    groups: [
      {
        title: "WhatsApp setup",
        items: [
          "WhatsApp Business API on your own number",
          "Green-tick verification guidance",
          "Business profile, catalogue and quick replies",
          "Message templates approved by Meta",
        ],
      },
      {
        title: "Auto-replies",
        items: [
          "Instant welcome and menu replies",
          "Prices, brochures and location on request",
          "Replies in English, Telugu or Hindi",
          "After-hours replies",
          "Hand-over to a person when needed",
        ],
      },
      {
        title: "Instagram automation",
        items: [
          "Comment-to-DM on posts and reels",
          "Keyword replies in DMs",
          "Story reply and mention replies",
          "Links to WhatsApp, forms or payment",
        ],
      },
      {
        title: "Leads and follow-ups",
        items: [
          "Every enquiry saved with name and number",
          "Tags by interest, source and stage",
          "Follow-up messages on a schedule",
          "Appointment and payment reminders",
        ],
      },
      {
        title: "Broadcasts and campaigns",
        items: [
          "Offers and updates to opted-in customers",
          "Lists by interest or purchase",
          "Festival and launch campaigns",
          "Delivery and read reports",
        ],
      },
      {
        title: "Safe and compliant",
        items: [
          "Official Meta APIs only",
          "Opt-in and opt-out handled",
          "Your number and data stay yours",
          "Changes as your offers change",
        ],
      },
    ],
  },
  {
    id: "voice",
    icon: "phone-call",
    title: "AI voice agents",
    text: "AI agents that answer and make phone calls in Telugu, Hindi and English, so no call goes unanswered.",
    points: [
      "Answers calls day and night",
      "Speaks Indian languages",
      "Books appointments",
      "Call summaries and records",
    ],
    bestFor: "Businesses missing calls after hours, or spending staff time answering the same questions all day.",
    where: "Phone calls on a business number, with every call logged in your CRM",
    includes: [
      "We list the calls you get and how each should be handled",
      "Scripts and answers written for your business",
      "A natural voice in the language your callers speak",
      "Incoming calls answered, outgoing calls made on schedule",
      "Details collected, appointments booked, reminders sent",
      "Hand-over to a person when the caller needs one",
    ],
    receive: [
      "A voice agent answering on your business number",
      "A recording and transcript of every call",
      "A short summary after each call",
      "Callers saved as leads with their details",
    ],
    groups: [
      {
        title: "Incoming calls",
        items: [
          "Answers every call, day and night",
          "Answers questions on prices, timings and location",
          "Takes enquiries and orders",
          "Handles many calls at the same time",
        ],
      },
      {
        title: "Outgoing calls",
        items: [
          "Follow-up calls to new leads",
          "Appointment and payment reminders",
          "Feedback and review calls",
          "Calls to missed and old enquiries",
        ],
      },
      {
        title: "Languages and voice",
        items: [
          "Telugu, Hindi, English and more Indian languages",
          "Understands mixed speech like Tenglish and Hinglish",
          "Natural voice, chosen for your brand",
          "Your business name and greeting",
        ],
      },
      {
        title: "Bookings and actions",
        items: [
          "Books, moves and cancels appointments",
          "Collects name, number and requirement",
          "Sends WhatsApp details after the call",
          "Updates the lead in your CRM",
        ],
      },
      {
        title: "Hand-over and control",
        items: [
          "Transfers to a person when needed",
          "Business hours and holiday rules",
          "Topics it must not answer",
          "Scripts updated as your business changes",
        ],
      },
      {
        title: "Records and reports",
        items: [
          "Recording and transcript of every call",
          "Call summary and outcome",
          "Missed, answered and transferred counts",
          "Calls that turned into leads or bookings",
        ],
      },
    ],
  },
];

const clients: { icon: GlyphName; label: string }[] = [
  { icon: "graduation-cap", label: "Coaching institutes and academies" },
  { icon: "stethoscope", label: "Clinics and wellness" },
  { icon: "building-2", label: "Real estate" },
  { icon: "store", label: "Retail, jewellery and D2C brands" },
  { icon: "briefcase", label: "Local and service businesses" },
];

const reasons: { icon: GlyphName; title: string; text: string }[] = [
  {
    icon: "users",
    title: "One team, start to finish",
    text: "The people who plan your project are the ones who build and support it. No hand-offs to strangers.",
  },
  {
    icon: "blocks",
    title: "We build our own software",
    text: "We make ERIX, our own CRM and automation platform. Your website, store and social media connect to it when you need more.",
  },
  {
    icon: "file-text",
    title: "Everything in writing",
    text: "Scope and price are written down before we start, so there are no surprises midway.",
  },
  {
    icon: "key",
    title: "You own everything",
    text: "Your domain, accounts, code and content stay in your name. We work through access you give us, never your passwords.",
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
  {
    q: "Do I need to record videos for social media?",
    a: "For reels, a few short clips from your phone each month are enough. We send you the topics and edit everything.",
  },
  {
    q: "What happens after my website or store goes live?",
    a: "We stay on for fixes and small changes, and you can update text and images yourself from the admin panel.",
  },
  {
    q: "Is WhatsApp automation allowed by WhatsApp?",
    a: "Yes. We use the official WhatsApp Business API and Meta-approved message templates, so your number stays safe.",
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
              <Link href="#offer" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                See services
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

      {/* ── What we offer: the overview ── */}
      <MkSection
        id="offer"
        title="What we offer"
        lead="Take one service or combine them. Every project starts with a written proposal."
      >
        <ul className="grid list-none gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.id} className="flex flex-col rounded-xl bg-surface px-6 py-[26px] shadow-card">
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
              <Link
                href={`#${s.id}`}
                className="group mt-auto inline-flex items-center gap-1.5 pt-6 font-sans text-[15px]/5 font-[650] text-accent hover:underline hover:underline-offset-3"
              >
                See details
                <Icon
                  name="arrow-down"
                  size={14}
                  variant="line"
                  className="transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-4 rounded-xl bg-accent-muted px-6 py-[26px] md:col-span-2 md:flex-row md:items-center lg:col-span-3">
            <div>
              <h3 className="font-sans text-lg/6 font-[650] tracking-[-0.01em]">Not sure what you need?</h3>
              <p className="mt-2 font-sans text-[15px]/[1.6] text-muted-foreground">
                Tell us about your business in a few lines. We&apos;ll suggest what fits, and what you can skip.
              </p>
            </div>
            <Link
              href={EMAIL_CTA.href}
              className="group inline-flex shrink-0 items-center gap-1.5 font-sans text-[15px]/5 font-[650] text-accent hover:underline hover:underline-offset-3"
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

      {/* ── Each service in detail ── */}
      <MkSection
        id="details"
        tone="subtle"
        title="Each service in detail"
        lead="Who it is for, where it works, what we do and what you get."
      >
        <div className="grid gap-5">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="scroll-mt-24 grid gap-8 rounded-[16px] bg-surface p-7 shadow-card md:p-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
            >
              <div>
                <span className="mb-[18px] grid size-11 place-items-center rounded-lg bg-accent-muted text-accent">
                  <Icon name={s.icon} size={20} variant="duo" />
                </span>
                <h3 id={`${s.id}-title`} className="font-display text-mk-h3 text-foreground text-balance">
                  {s.title}
                </h3>
                <p className="mt-3 font-sans text-[15.5px]/[1.65] text-muted-foreground">{s.text}</p>
                <dl className="mt-6 grid gap-4 border-t border-border-soft pt-6">
                  <div>
                    <dt className="font-sans text-[13px]/[18px] font-semibold text-subtle">Best for</dt>
                    <dd className="mt-1 font-sans text-[15px]/[1.6] text-foreground">{s.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[13px]/[18px] font-semibold text-subtle">Where</dt>
                    <dd className="mt-1 font-sans text-[15px]/[1.6] text-foreground">{s.where}</dd>
                  </div>
                </dl>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="font-sans text-[15px]/5 font-[650] text-foreground">What we do</h4>
                  <ul className="mt-4 grid list-none gap-3">
                    {s.includes.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 font-sans text-[14.5px]/[21px]">
                        <Icon
                          name="check"
                          size={15}
                          strokeWidth={2.2}
                          variant="line"
                          className="mt-[3px] shrink-0 text-accent"
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sm:border-l sm:border-border-soft sm:pl-8">
                  <h4 className="font-sans text-[15px]/5 font-[650] text-foreground">What you get</h4>
                  <ul className="mt-4 grid list-none gap-3">
                    {s.receive.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 font-sans text-[14.5px]/[21px]">
                        <Icon name="circle-check" size={15} variant="line" className="mt-[3px] shrink-0 text-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {s.groups && (
                <div className="border-t border-border-soft pt-8 lg:col-span-2">
                  <h4 className="font-sans text-[15px]/5 font-[650] text-foreground">Everything included</h4>
                  <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {s.groups.map((g) => (
                      <section key={g.title} aria-label={g.title}>
                        <h5 className="font-sans text-[13px]/[18px] font-semibold text-accent">{g.title}</h5>
                        <ul className="mt-3 grid list-none gap-2">
                          {g.items.map((it) => (
                            <li
                              key={it}
                              className="relative pl-4 font-sans text-[14.5px]/[21px] text-muted-foreground before:absolute before:top-[9px] before:left-0 before:size-1.5 before:rounded-full before:bg-border-strong"
                            >
                              {it}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </MkSection>

      {/* ── Why ECODrIx ── */}
      <MkSection id="why" title="Why work with ECODrIx">
        <ol className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="grid grid-cols-[44px_1fr] gap-4">
              <span className="grid size-11 place-items-center rounded-lg bg-accent-muted text-accent">
                <Icon name={r.icon} size={20} variant="duo" />
              </span>
              <div>
                <h3 className="font-sans text-[19px] font-semibold tracking-normal">{r.title}</h3>
                <p className="mt-2 text-[16px] text-muted-foreground">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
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
