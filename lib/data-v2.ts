// Demo content for landing page v2 (/v2). Placeholder figures only.
import type { IconName } from "@/components/icons";

export const rotatingWords = ["Meta ads", "Google ads", "SEO", "tracking"];

export const hexTools = [
  "ga4", "meta", "google ads", "shopify", "gtm", "tiktok",
  "klaviyo", "looker", "search console", "hubspot", "bing ads", "server-side",
];

export const bento = {
  partners: { value: 42, suffix: "+", title: "Growth Partners scaled", text: "E-commerce brands and service businesses across retail, health, education and B2B.", source: "WizzleCraft CRM · 2024 to 2026" },
  team: { title: "One senior team", text: "Strategy, tracking, paid media, SEO and reporting, all under one roof." },
  gap: { value: 31, suffix: "%", title: "Average tracking gap at audit", text: "The share of real orders platforms could not see before we fixed tracking.", source: "WizzleCraft audits, n=38 · 2025 to 2026" },
  roas: { value: 2.4, decimals: 1, suffix: "x", title: "Median blended ROAS", text: "After 90 days of measurement-first management.", source: "Partner ad accounts · Q1 to Q3 2026" },
  markets: { title: "Growth Partners in 6 countries", text: "Campaigns run in English across the UK, Ireland, the US, Canada, Australia and the UAE.", codes: ["uk", "ie", "us", "ca", "au", "ae"] },
};

export type V2Case = {
  slug: string;
  tags: string[];
  title: string;
  text: string;
  kpis: { label: string; value: string }[];
  chart: number[];
  chartLabel: string;
  source: string;
};

export const v2Cases: V2Case[] = [
  {
    slug: "northfield-coffee",
    tags: ["E-commerce", "Tracking"],
    title: "Meta was missing a third of orders. Here is how we found them.",
    text: "We rebuilt purchase events with a shared event ID, matched values to real order totals, then moved budget into the angle that proved incremental.",
    kpis: [
      { label: "roas", value: "2.9x" },
      { label: "orders found", value: "+34%" },
      { label: "revenue", value: "+64%" },
      { label: "cpa", value: "-28%" },
    ],
    chart: [22, 24, 23, 26, 25, 31, 36, 40, 44, 49, 55, 60],
    chartLabel: "subscription revenue // 6 months",
    source: "Shopify · Mar to Aug 2026",
  },
  {
    slug: "halden-dental",
    tags: ["Healthcare", "Search ads"],
    title: "From form fills to booked treatments in one quarter.",
    text: "We connected the booking system to Google Ads, switched bidding to value per booked treatment and cut 212 wasted search terms.",
    kpis: [
      { label: "cost per patient", value: "-41%" },
      { label: "consults", value: "+27%" },
      { label: "terms cut", value: "212" },
      { label: "spam leads", value: "-63%" },
    ],
    chart: [60, 58, 57, 52, 49, 46, 44, 41, 39, 37, 36, 35],
    chartLabel: "cost per booked patient // 6 months",
    source: "Practice CRM · Jan to Jun 2026",
  },
  {
    slug: "kora-skin",
    tags: ["Beauty", "Paid social"],
    title: "Three creative tests that paid for the year.",
    text: "One variable per test, a fixed spend threshold and a weekly read. Twelve angles retired, three scaled.",
    kpis: [
      { label: "roas", value: "3.1x" },
      { label: "new customer cpa", value: "-22%" },
      { label: "organic revenue", value: "+48%" },
      { label: "tests run", value: "15" },
    ],
    chart: [18, 20, 19, 24, 27, 26, 32, 35, 38, 41, 43, 47],
    chartLabel: "blended roas index // 6 months",
    source: "Shopify and Meta · Q2 to Q3 2026",
  },
];

export const apart: { title: string; text: string; icon: IconName; tint: "mint" | "violet" | "electric" | "paper" }[] = [
  { title: "Tracking before spend", text: "We verify every event and order value before we raise a single budget.", icon: "verified", tint: "mint" },
  { title: "Support after the report", text: "A weekly call and a shared dashboard. You never wait a month to know what is happening.", icon: "chat", tint: "violet" },
  { title: "We show the misses", text: "Tests that failed go in the report, with what we changed because of them.", icon: "chart", tint: "electric" },
  { title: "One senior lead", text: "The person who plans your account runs it. No hand-off to a junior team.", icon: "users", tint: "violet" },
  { title: "You own everything", text: "Ad accounts, tags and dashboards are built in your name from day one.", icon: "lock", tint: "mint" },
];

export type V2Service = { title: string; text: string; href: string; visual: "tracking" | "social" | "search" | "seo" | "content" | "report" };

export const v2Services: V2Service[] = [
  { title: "Tracking and attribution", text: "GA4, server-side tagging and conversion APIs, verified against real orders.", href: "/services/tracking", visual: "tracking" },
  { title: "Meta and TikTok ads", text: "Creative testing with a roadmap and budgets that follow proof.", href: "/services/paid-social", visual: "social" },
  { title: "Google and Bing ads", text: "Search, Shopping and Performance Max fed with clean conversion data.", href: "/services/search-ads", visual: "search" },
  { title: "SEO", text: "Technical fixes and intent-led content, reported by revenue.", href: "/services/seo", visual: "seo" },
  { title: "Content and social", text: "Carousels, short video and posts built from what the data says works.", href: "/services/paid-social", visual: "content" },
  { title: "Reporting dashboards", text: "One live dashboard everyone agrees on, with source and period on every number.", href: "/services/tracking", visual: "report" },
];

export type PixelIconName = "target" | "search" | "gear" | "branch" | "bolt" | "check" | "bars" | "arrow";

export const v2Process: { title: string; text: string; icon: PixelIconName }[] = [
  { title: "Understand the business", text: "Margins, goals, seasonality and what a good customer is worth to you.", icon: "target" },
  { title: "Audit the tracking", text: "Every pixel, event and report checked against your real orders.", icon: "search" },
  { title: "Fix the data", text: "Server-side events, deduplication and order values that match.", icon: "gear" },
  { title: "Plan the tests", text: "A roadmap with one variable per test, a budget and a read day.", icon: "branch" },
  { title: "Launch campaigns", text: "Fast in, clean structure, nothing launched without tracking verified.", icon: "bolt" },
  { title: "Read the results", text: "Weekly reads against the plan, including what did not work.", icon: "check" },
  { title: "Scale what is proven", text: "Budget moves only into what survived the test.", icon: "bars" },
  { title: "Report and repeat", text: "A short weekly note and a live dashboard. Then the next test.", icon: "arrow" },
];

export const industries = [
  "E-commerce", "Subscriptions", "Healthcare", "Dental", "Education", "SaaS",
  "Local services", "Beauty", "Home and furniture", "B2B lead gen", "Pet care", "Fitness",
];

export const v2Faqs = [
  { q: "What kinds of businesses do you work with?", a: "Founders, e-commerce brands and service businesses with real ad budgets, usually between £5k and £150k a month." },
  { q: "What makes WizzleCraft different from other agencies?", a: "Measurement first. We fix tracking before we scale spend, and every number we report shows its source and period." },
  { q: "Do you work with smaller budgets?", a: "Below £5k a month we usually recommend a one-off tracking reset. It is the highest return work you can buy at that size." },
  { q: "How long until we see results?", a: "The tracking reset takes about two weeks. First test reads arrive four to six weeks later, on dates we agree up front." },
  { q: "How is pricing set?", a: "A fixed monthly fee based on scope, never a percentage of spend. That way we are never paid more for spending more." },
];

export const budgetChips = ["Not sure", "Under £5k", "£5k to £15k", "£15k to £50k", "£50k to £150k", "£150k and up"];
