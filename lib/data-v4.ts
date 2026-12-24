// All content for landing page v4 (/v4).
//
// Text in [square brackets] is a placeholder still to be supplied. Replace the
// whole string, brackets included. While NEXT_PUBLIC_V4_PREVIEW is not "off",
// placeholders are shown so the layout can be reviewed. With it set to "off",
// anything that still holds a bracket is left out of the page, so a number
// whose receipt is incomplete cannot be published.

export const PREVIEW = process.env.NEXT_PUBLIC_V4_PREVIEW !== "off";

/** True when no string anywhere inside the value is a [placeholder]. */
export function isReal(value: unknown): boolean {
  if (typeof value === "string") return !value.includes("[");
  if (value && typeof value === "object") return Object.values(value).every(isReal);
  return true;
}

/** Show it: either it is real, or we are reviewing the layout. */
export const canShow = (value: unknown) => PREVIEW || isReal(value);
const publishable = <T,>(items: T[]) => items.filter(canShow);

/**
 * The evidence behind a number. Only source and period show on the page. The
 * rest is our own check: a number with a gap here is not published.
 */
export type Receipt = {
  id: string;
  partner: string;
  before: string;
  after: string;
  period: string;
  comparedWith: string;
  source: string;
  method: string;
  sample: string;
  alsoChanged: string;
  checkedBy: string;
};

export type Figure = { value: string; label: string; receipt: Receipt };

const blankReceipt: Receipt = {
  id: "[id]",
  partner: "[Name, or sector if private]",
  before: "[value]",
  after: "[value]",
  period: "[start] to [end]",
  comparedWith: "[period or control group]",
  source: "[orders database / GA4]",
  method: "[before and after / lift test]",
  sample: "[orders, n = ?]",
  alsoChanged: "[price, season, stock]",
  checkedBy: "[name], [date]",
};

/* ---------- contact and booking ---------- */

export const contact = {
  email: "[Real email]",
  phone: "[Real phone]",
  address: "[Registered address]",
  companyNumber: "[Company number]",
};

/** Embeddable calendar link, for example from Cal.com or Calendly. */
export const bookingUrl: string = "[Booking calendar embed]";

/* ---------- hero, partners, statement ---------- */

/** What every tracking reset covers, shown along the foot of the hero. */
export const checks = [
  { name: "GA4 events", status: "Verified" },
  { name: "Conversions API", status: "Fixed" },
  { name: "Deduplication", status: "Fixed" },
  { name: "Order values", status: "Matched" },
];

/** `logo` is a file in /public. Written permission needed for each one. */
const partnerLogos: { name: string; logo: string }[] = [
  { name: "[Logo]", logo: "[Logo]" },
  { name: "[Logo]", logo: "[Logo]" },
  { name: "[Logo]", logo: "[Logo]" },
  { name: "[Logo]", logo: "[Logo]" },
  { name: "[Logo]", logo: "[Logo]" },
];
const shownLogos = publishable(partnerLogos);
/** The row stays hidden until there are five. */
export const partners = shownLogos.length >= 5 ? shownLogos : [];

const gap: Figure = { value: "[X%]", label: "[of orders missing from tracking at audit]", receipt: blankReceipt };
export const gapFigure = canShow(gap) ? gap : null;

/* ---------- plans ---------- */

const price = "[YOUR PRICE]";
export const growthPrice = canShow(price) ? price : null;

export const plans = [
  {
    name: "Tracking reset",
    terms: "One-off",
    text: "For anyone who doubts their numbers.",
    items: ["Full pixel and event audit", "Server-side tagging and Conversions API", "Order values matched to revenue", "Handover call and written report"],
    price: "[YOUR PRICE]",
  },
  {
    name: "Growth partnership",
    terms: "Fixed monthly fee",
    text: "Tracking, paid media and reporting run by one senior pod.",
    items: ["Everything in Tracking reset", "Meta, Google and TikTok ads", "Test roadmap with read dates", "Live dashboard and weekly call"],
    price: "[YOUR PRICE] a month",
  },
  {
    name: "SEO and content",
    terms: "Fixed monthly fee",
    text: "Technical fixes and content, reported by revenue, not rankings.",
    items: ["Technical SEO audit and fixes", "Content plan from search intent", "Revenue-based reporting", "Works alongside paid media"],
    price: "[YOUR PRICE] a month",
  },
];

/* ---------- process ---------- */

export const keys = [
  { name: "Audit", text: "Every pixel and event checked against real orders." },
  { name: "Reset", text: "Every platform tells the same, true story." },
  { name: "Test", text: "One variable, a set budget and a read day." },
  { name: "Scale", text: "Spend moves only into what is proven." },
];

/* ---------- dashboard ---------- */

const metrics: Figure[] = [
  { label: "ROAS", value: "[x.x]", receipt: blankReceipt },
  { label: "Orders found", value: "[+X%]", receipt: blankReceipt },
  { label: "Revenue", value: "[+X%]", receipt: blankReceipt },
  { label: "CPA", value: "[-X%]", receipt: blankReceipt },
];
/** `chart` is a product screenshot in /public once the dashboard exists. */
const dash = { metrics, chart: "[Revenue line chart]", chartNote: "Source: [system] · [period]" };
export const dashboard = canShow(dash) ? dash : null;

/* ---------- case studies ---------- */

export type Case = {
  slug: string;
  partner: string;
  industry: string;
  service: string;
  markets: string;
  period: string;
  title: string;
  summary: string;
  /** Business result first, then cost result, then tracking gap closed. */
  figures: Figure[];
  broken: { text: string; chart: string };
  changed: { text: string; steps: string[] };
  happened: { text: string; chart: string };
  miss: string;
  /** No approved quote, no section: leave it out. */
  quote?: { text: string; name: string; role: string; company: string; profile: string };
};

const blankCase = (slug: string, value: string): Case => ({
  slug,
  partner: "[Growth Partner]",
  industry: "[Industry]",
  service: "[Service]",
  markets: "[Markets]",
  period: "[Start] to [End]",
  title: "[What changed for the business, in one plain sentence]",
  summary: "[Two lines: what was broken, what we changed, what happened.]",
  figures: [
    { value, label: "[Business result]", receipt: blankReceipt },
    { value: "[-X%]", label: "[Cost result]", receipt: blankReceipt },
    { value: "[X%]", label: "[Tracking gap closed]", receipt: blankReceipt },
  ],
  broken: {
    text: "[The numbers the team trusted, and the gap found at audit.]",
    chart: "[Before: platform orders against store orders]",
  },
  changed: {
    text: "[Tracking first, then media. In order, with dates.]",
    steps: ["[Audit finding fixed]", "[Test run, budget, read day]", "[Spend moved, and why]"],
  },
  happened: { text: "[Result against the baseline.]", chart: "[Result over time, with the change dates marked]" },
  miss: "[One honest miss and what it taught us.]",
  quote: { text: "[Approved quote]", name: "[Full name]", role: "[Role]", company: "[Company]", profile: "[Profile link]" },
});

/** Every slug, so the build knows the routes. Pages use `cases`. */
export const allCases: Case[] = [
  blankCase("case-study-1", "[+X%]"),
  blankCase("case-study-2", "[-X%]"),
  blankCase("case-study-3", "[X.Xx]"),
];
export const cases = publishable(allCases);

/* ---------- industries ---------- */

export type Industry = {
  slug: string;
  name: string;
  line: string;
  /** The playbook page goes live once this is written. */
  playbook: { breaks: string; first: string; report: string; miss: string };
};

const blankPlaybook = {
  breaks: "[What usually goes wrong with tracking in this industry]",
  first: "[What we check and fix first, in order]",
  report: "[The numbers this industry should be judged on, and where they come from]",
  miss: "[One thing we tried in this industry that failed, and what it taught us]",
};

export const industries: Industry[] = [
  { slug: "e-commerce", name: "E-commerce", line: "Ads and SEO judged on real store orders, not platform claims.", playbook: blankPlaybook },
  { slug: "healthcare", name: "Healthcare", line: "Search ads tied to booked appointments, not form fills.", playbook: blankPlaybook },
  { slug: "education", name: "Education", line: "Enrolment funnels planned around the term calendar.", playbook: blankPlaybook },
  { slug: "saas", name: "SaaS", line: "Demo and trial pipelines measured against closed revenue.", playbook: blankPlaybook },
  { slug: "local-services", name: "Local services", line: "Service-area SEO, call tracking and lead quality scoring.", playbook: blankPlaybook },
];

/* ---------- people ---------- */

export const founder = { name: "Muzahidul Islam", role: "Founder" };
const quote = "[Founder's own line on why we measure first.]";
export const founderQuote = canShow(quote) ? quote : null;

export const people = publishable([
  { ...founder, photo: "[Founder photo]", linkedin: "[LinkedIn]" },
  { name: "[Name]", role: "[Role]", photo: "[Lead photo]", linkedin: "[LinkedIn]" },
  { name: "[Name]", role: "[Role]", photo: "[Lead photo]", linkedin: "[LinkedIn]" },
]);

/* ---------- insights, trust, faq ---------- */

export const insights = publishable([
  { type: "Report", title: "[The tracking gap report, year]", image: "[Report cover]", href: "[link]" },
  { type: "Guide", title: "[Incrementality testing, explained]", image: "[Article image]", href: "[link]" },
  { type: "Guide", title: "[Server-side tracking checklist]", image: "[Article image]", href: "[link]" },
]);

export const trust = [
  { title: "You own everything", text: "Ad accounts, tags and dashboards in your name." },
  { title: "GDPR and consent", text: "Consent mode and data handling documented." },
  { title: "We report the misses", text: "Failed tests go in the report too." },
];
/** Only once earned. */
export const badges = publishable([
  { name: "[Meta]", logo: "[Meta]" },
  { name: "[Google]", logo: "[Google]" },
]);

/** Pages that do not exist yet. Swap each placeholder for its path. */
export const legal = publishable([
  { label: "Privacy", href: "[link]" },
  { label: "Cookies", href: "[link]" },
  { label: "Terms", href: "[link]" },
]);
export const trustPage = publishable([{ label: "Trust and compliance", href: "[link]" }]);

export const faqs = [
  {
    q: "Why do you start with tracking?",
    a: "Because every later decision depends on it. If the ad platform is missing orders, it moves budget to the wrong place. We fix that before we change any spend.",
  },
  {
    q: "Do you work with enterprise and multi-market teams?",
    a: "Yes. That work is scoped rather than sold as a plan, and can cover incrementality tests, mix modelling, server-side tracking and board reporting across markets. RFPs are welcome.",
  },
  {
    q: "How do you price?",
    a: "Growth plans have a fixed monthly fee. Enterprise work is scoped first, then quoted.",
  },
  {
    q: "Do we keep our ad accounts and data?",
    a: "Always. Everything is built in accounts you own. If we part ways, you keep every account, tag and dashboard.",
  },
  {
    q: "How do you report?",
    a: "A live dashboard everyone can open, plus a short weekly note. Every number shows its source and period, and failed tests are included.",
  },
];

/* ---------- navigation ---------- */

export const BOOK = "/v4#book";

export const nav = [
  { label: "Services", href: "/v4#services", show: true },
  { label: "Proof", href: "/v4#proof", show: cases.length > 0 },
  { label: "Industries", href: "/v4#industries", show: true },
  { label: "Insights", href: "/v4#insights", show: insights.length > 0 },
  { label: "About", href: "/v4#about", show: people.length > 0 },
].filter((n) => n.show);
