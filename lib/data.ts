// Demo data. Every Growth Partner, figure and person below is placeholder
// content for the prototype. Replace with real figures, sources and periods
// before launch (brand rule: never invent or round up results).

import type { IconName } from "@/components/icons";

export const site = {
  name: "WizzleCraft",
  tagline: "Proof, not guesswork.",
  oneLiner: "We find what works, prove it, then scale it.",
  boilerplate: "WizzleCraft is a performance marketing agency that proves results before it scales spend.",
  email: "hello@wizzlecraft.com",
  phone: "+44 20 0000 0000",
  address: "Studio 4, 12 Example Street, London",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Proof", href: "/proof" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export const stats = [
  { value: 42, suffix: "", label: "Growth Partners measured and scaled", source: "WizzleCraft CRM", period: "2024 to 2026" },
  { value: 31, suffix: "%", label: "Average share of orders missing from tracking at audit", source: "WizzleCraft audits, n=38", period: "2025 to 2026" },
  { value: 2.4, suffix: "x", decimals: 1, label: "Median blended ROAS after 90 days", source: "Partner ad accounts", period: "Q1 to Q3 2026" },
  { value: 18, suffix: "m", prefix: "£", label: "Ad spend managed and reported", source: "Platform billing", period: "last 12 months" },
];

export const partners = [
  "Northfield Coffee", "Kora Skin", "Halden Dental", "Oakmere", "Brightline Tutors",
  "Velo Supply", "Marrow & Co", "Fenwick Physio", "Lumen Lighting", "Tidewater Pet",
];

export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  icon: IconName;
  intro: string;
  includes: string[];
  outcomes: { label: string; value: string }[];
  forWho: string;
};

export const services: Service[] = [
  {
    slug: "tracking",
    num: "01",
    title: "Tracking reset",
    short: "Pixel, server events and analytics, checked and fixed.",
    icon: "verified",
    intro:
      "Every partnership starts here. If the numbers are wrong, every decision built on them is wrong too. We audit, fix and verify your tracking before we spend a penny more.",
    includes: [
      "GA4 event audit and rebuild",
      "Meta Conversions API and Google enhanced conversions",
      "Server-side tagging with event deduplication",
      "Order value checks against your real order totals",
      "One shared dashboard everyone agrees on",
    ],
    outcomes: [
      { label: "Typical audit", value: "10 days" },
      { label: "Events verified", value: "Every one" },
    ],
    forWho: "Brands whose platforms disagree on how many sales happened.",
  },
  {
    slug: "paid-social",
    num: "02",
    title: "Paid social",
    short: "Meta and TikTok campaigns that earn their budget.",
    icon: "users",
    intro:
      "Creative testing with a plan, budgets that follow proof, and reports that show what did not work as clearly as what did.",
    includes: [
      "Account structure built for clean testing",
      "Creative briefs, testing roadmap and weekly reads",
      "Audience and placement experiments",
      "Incrementality checks before scaling",
      "Weekly report with source and period on every number",
    ],
    outcomes: [
      { label: "Test cadence", value: "Weekly" },
      { label: "Scale rule", value: "Proof first" },
    ],
    forWho: "E-commerce and lead-gen brands spending from £5k a month.",
  },
  {
    slug: "search-ads",
    num: "03",
    title: "Search ads",
    short: "Google and Microsoft Ads built on clean conversion data.",
    icon: "search",
    intro:
      "Search works when the conversions it learns from are real. We feed the algorithm the truth, then manage bids, queries and feeds around it.",
    includes: [
      "Search, Performance Max and Shopping",
      "Query mining and negative keyword hygiene",
      "Merchant Center feed fixes",
      "Value-based bidding on verified revenue",
      "Brand versus non-brand reporting, split honestly",
    ],
    outcomes: [
      { label: "Query reviews", value: "Twice weekly" },
      { label: "Brand split", value: "Always" },
    ],
    forWho: "Service businesses and shops with high-intent demand.",
  },
  {
    slug: "seo",
    num: "04",
    title: "SEO and content",
    short: "Search visibility that compounds, measured like paid.",
    icon: "chart",
    intro:
      "Organic growth is slower, so it needs better proof. We tie rankings to revenue and only write what we can measure.",
    includes: [
      "Technical audit and fixes",
      "Topic research tied to buying intent",
      "Content briefs, writing and on-page optimisation",
      "Local SEO for service areas",
      "Monthly revenue attribution for organic",
    ],
    outcomes: [
      { label: "Reporting", value: "Monthly" },
      { label: "Measured by", value: "Revenue" },
    ],
    forWho: "Brands ready to build an asset, not rent one.",
  },
];

export type CaseStudy = {
  slug: string;
  partner: string;
  sector: string;
  services: string[];
  headline: string;
  metric: string;
  metricLabel: string;
  source: string;
  period: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "northfield-coffee",
    partner: "Northfield Coffee",
    sector: "E-commerce · subscriptions",
    services: ["Tracking reset", "Paid social"],
    headline: "Found the missing third of orders, then scaled.",
    metric: "+64%",
    metricLabel: "subscription revenue",
    source: "Shopify",
    period: "Mar to Aug 2026",
    summary: "Meta was missing 34% of purchases. We fixed the tracking first, then moved budget to what was really working.",
    challenge:
      "Meta and GA4 disagreed by more than a third. The team was cutting campaigns that were actually profitable and scaling ones that were not.",
    approach: [
      "Rebuilt purchase events with Conversions API and a shared event ID",
      "Matched event values to real order totals, including subscriptions",
      "Paused two campaigns that looked good but did not survive a holdout test",
      "Moved 40% of budget into the creative angle that proved incremental",
    ],
    results: [
      { value: "+64%", label: "Subscription revenue" },
      { value: "34%", label: "Orders recovered in tracking" },
      { value: "2.9x", label: "Blended ROAS, up from 1.8x" },
    ],
    quote: {
      text: "They told us our best campaign was our worst one, and showed us why. Then they fixed it.",
      name: "Priya Nandakumar",
      role: "Founder, Northfield Coffee",
    },
  },
  {
    slug: "halden-dental",
    partner: "Halden Dental",
    sector: "Local services · healthcare",
    services: ["Search ads", "Tracking reset"],
    headline: "Booked treatments, not form fills.",
    metric: "-41%",
    metricLabel: "cost per booked patient",
    source: "Practice CRM",
    period: "Jan to Jun 2026",
    summary: "Google was optimising for form fills that never booked. We sent it booked appointments instead.",
    challenge:
      "Lead volume looked healthy, but the front desk said most enquiries were spam or price shoppers.",
    approach: [
      "Connected the booking system to Google Ads with offline conversions",
      "Switched bidding to value per booked treatment",
      "Cut 212 irrelevant search terms in the first month",
    ],
    results: [
      { value: "-41%", label: "Cost per booked patient" },
      { value: "+27%", label: "Implant consultations" },
      { value: "212", label: "Wasted search terms removed" },
    ],
    quote: {
      text: "For the first time the ads report and the diary say the same thing.",
      name: "Dr Tom Halden",
      role: "Principal dentist",
    },
  },
  {
    slug: "kora-skin",
    partner: "Kora Skin",
    sector: "E-commerce · beauty",
    services: ["Paid social", "SEO and content"],
    headline: "Three creative tests that paid for the year.",
    metric: "3.1x",
    metricLabel: "blended ROAS",
    source: "Shopify and Meta",
    period: "Q2 to Q3 2026",
    summary: "A structured creative roadmap found three repeatable angles and retired twelve that only looked good.",
    challenge: "Creative was chosen by taste. Winners could not be repeated and losers stayed live for months.",
    approach: [
      "Built a testing roadmap with one variable per test",
      "Read results weekly against a fixed spend threshold",
      "Turned winning angles into SEO content for evergreen demand",
    ],
    results: [
      { value: "3.1x", label: "Blended ROAS" },
      { value: "-22%", label: "Cost per new customer" },
      { value: "+48%", label: "Organic revenue" },
    ],
  },
  {
    slug: "brightline-tutors",
    partner: "Brightline Tutors",
    sector: "Education · lead generation",
    services: ["Search ads", "SEO and content"],
    headline: "Local search that fills the timetable.",
    metric: "+52%",
    metricLabel: "enrolled students",
    source: "Enrolment system",
    period: "Sep 2025 to Feb 2026",
    summary: "Area pages and tight local campaigns turned search into the main source of new families.",
    challenge: "Most enquiries came from outside the areas the tutors could travel to.",
    approach: [
      "Rebuilt location targeting by tutor coverage area",
      "Published 18 area pages with real tutor availability",
      "Tracked enrolments, not enquiries",
    ],
    results: [
      { value: "+52%", label: "Enrolled students" },
      { value: "18", label: "Area pages ranking top 3" },
      { value: "-35%", label: "Out-of-area enquiries" },
    ],
  },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read: string;
  date: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "five-tracking-leaks",
    title: "Five tracking leaks that cost you sales",
    excerpt: "Most accounts we audit lose a quarter to a third of their orders before the ads team ever sees them.",
    category: "Tracking",
    read: "6 min",
    date: "28 Nov 2026",
    body: [
      "Before we raise any budget, we check five places where orders go missing. In most audits at least two of them are leaking.",
      "First, duplicate events. When the browser pixel and the server both send a purchase without a shared event ID, platforms either count it twice or drop one at random.",
      "Second, wrong values. If the value sent is not the real order total, value-based bidding learns from fiction.",
      "Third, consent banners that block everything until the second page view. Fourth, checkout domains that break the session. Fifth, subscriptions that never report renewals.",
      "Fix these first. Then spend.",
    ],
  },
  {
    slug: "roas-explained",
    title: "ROAS, explained without the jargon",
    excerpt: "What return on ad spend tells you, what it hides, and the one number we report next to it.",
    category: "Measurement",
    read: "4 min",
    date: "14 Nov 2026",
    body: [
      "ROAS is revenue divided by ad spend. It is useful and easy to misread.",
      "Platform ROAS counts every sale the platform touched, including ones that would have happened anyway. That is why we always report blended ROAS next to it: total revenue over total spend.",
      "If platform ROAS goes up while blended ROAS stays flat, the ads are claiming credit, not creating sales.",
    ],
  },
  {
    slug: "measure-then-scale",
    title: "Measure first, then scale",
    excerpt: "Why we spend the first two weeks of every partnership not running ads.",
    category: "Approach",
    read: "5 min",
    date: "30 Oct 2026",
    body: [
      "New Growth Partners sometimes ask why we do not start with campaigns. The answer is simple: we would be guessing.",
      "Two weeks of measurement work usually changes which channel gets the next pound. That is worth more than two weeks of spend.",
    ],
  },
  {
    slug: "holdout-tests",
    title: "Holdout tests for small budgets",
    excerpt: "You do not need a data science team to test whether a campaign is incremental.",
    category: "Testing",
    read: "7 min",
    date: "16 Oct 2026",
    body: [
      "A holdout test pauses ads for a slice of your audience or regions and compares results with the rest.",
      "With clear rules on duration and spend, even a £5k monthly account can learn something real in four weeks.",
    ],
  },
  {
    slug: "local-seo-service-areas",
    title: "Local SEO for businesses that travel",
    excerpt: "Area pages that rank and convert, without thin copy or fake addresses.",
    category: "SEO",
    read: "5 min",
    date: "2 Oct 2026",
    body: [
      "If you serve an area rather than a shopfront, your pages need to prove you really work there.",
      "Real availability, real reviews from that area and real photos beat keyword stuffing every time.",
    ],
  },
  {
    slug: "creative-testing-roadmap",
    title: "A creative testing roadmap you can repeat",
    excerpt: "One variable per test, a fixed spend threshold and a weekly read. That is the whole system.",
    category: "Paid social",
    read: "6 min",
    date: "18 Sep 2026",
    body: [
      "Most creative tests fail because they change five things at once. You learn nothing you can repeat.",
      "Pick one variable: hook, offer, format or audience. Set the spend needed to read it. Decide on the read day before you launch.",
    ],
  },
];

export const process = [
  { num: "01", title: "Audit", text: "We check every pixel, event and report against your real orders.", icon: "search" as IconName },
  { num: "02", title: "Reset", text: "We fix tracking so every platform tells the same, true story.", icon: "verified" as IconName },
  { num: "03", title: "Test", text: "We run clear, one-variable tests with a set budget and read day.", icon: "activity" as IconName },
  { num: "04", title: "Scale", text: "We move spend only into what the numbers have proven.", icon: "lightning" as IconName },
];

export const differences = [
  { title: "Measurement first", text: "No campaign launches until tracking is verified.", icon: "verified" as IconName },
  { title: "Source on every number", text: "Every figure in every report shows where it came from and when.", icon: "database" as IconName },
  { title: "We report the misses", text: "What did not work goes in the report too, with what we changed.", icon: "chart" as IconName },
  { title: "Growth Partners, not clients", text: "One senior lead, a shared dashboard and a weekly call.", icon: "users" as IconName },
];

export const testimonials = [
  {
    quote: "They told us our best campaign was our worst one, and showed us why. Then they fixed it.",
    name: "Priya Nandakumar",
    role: "Founder, Northfield Coffee",
  },
  {
    quote: "For the first time the ads report and the diary say the same thing.",
    name: "Dr Tom Halden",
    role: "Principal dentist, Halden Dental",
  },
  {
    quote: "The weekly report is the only one I read end to end. Short, plain and honest.",
    name: "Lena Okafor",
    role: "Head of marketing, Kora Skin",
  },
];

export const faqs = [
  {
    q: "Why do you start with tracking instead of ads?",
    a: "Because every decision is only as good as the data behind it. In our audits, tracking misses about a third of orders on average. Fixing that first usually changes where the next pound should go.",
  },
  {
    q: "What budget do you work with?",
    a: "Most Growth Partners spend between £5k and £150k a month on ads. Below that, we usually recommend a one-off tracking reset instead of ongoing management.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. Nobody honest can. We guarantee clear tracking, clear tests and reports that show what worked and what did not.",
  },
  {
    q: "How long until we see results?",
    a: "The tracking reset takes about two weeks. First test reads come four to six weeks after that. We agree the read dates with you up front.",
  },
  {
    q: "Do we keep our ad accounts and data?",
    a: "Always. Everything is built in accounts you own. If we part ways, you keep every account, tag and dashboard.",
  },
  {
    q: "How do you report?",
    a: "A shared live dashboard plus a short weekly note. Every number shows its source and period.",
  },
];

export const team = [
  { name: "Alex Morgan", role: "Founder and growth lead", initials: "AM" },
  { name: "Maya Collins", role: "Head of measurement", initials: "MC" },
  { name: "Daniel Osei", role: "Paid social lead", initials: "DO" },
  { name: "Aisha Karim", role: "Search and SEO lead", initials: "AK" },
];

export const values = [
  { num: "01", title: "Proof", text: "We measure before we spend and report what is true, including what did not work." },
  { num: "02", title: "Craft", text: "It is in our name. Every ad, report and slide is finished properly." },
  { num: "03", title: "Momentum", text: "We move fast, test often and keep Growth Partners ahead of their market." },
  { num: "04", title: "Partnership", text: "Growth Partners, never clients. We win when they grow." },
];

export const budgets = ["Not sure yet", "£5k to £15k a month", "£15k to £50k a month", "£50k to £150k a month", "£150k and up"];
