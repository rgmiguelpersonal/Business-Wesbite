// Single source of truth for the booking link. Update once, used everywhere.
export const BOOKING_URL = "BOOKING_URL_HERE";

export type Accent = "pink" | "blue" | "butter" | "pistachio" | "cream";

export const navLinks = [
  { label: "Method", href: "#method" },
  { label: "Services", href: "#services" },
  { label: "Lab Results", href: "#results" },
  { label: "Behind the Lab", href: "#about" },
];

export const tickerItems = [
  "DIAGNOSE",
  "STRATEGIZE",
  "BUILD",
  "CONVERT",
  "RETAIN",
  "OPTIMIZE",
  "SCALE",
];

export const journeyStages = [
  {
    label: "Attention",
    note: "They notice you exist.",
  },
  {
    label: "Nurture",
    note: "They learn to trust you.",
  },
  {
    label: "Convert",
    note: "They become a customer.",
  },
  {
    label: "Retain",
    note: "They come back on purpose.",
  },
  {
    label: "Reactivate",
    note: "They come back anyway.",
  },
  {
    label: "Scale",
    note: "The system repeats itself.",
  },
];

export const stackPieces = [
  "Email",
  "SMS",
  "Content",
  "Funnels",
  "Customers",
  "Offers",
  "Automations",
  "Traffic",
];

export type Service = {
  name: string;
  outcome: string;
  symbol: string;
  labNote?: string;
  accent: Accent;
};

export const services: Service[] = [
  {
    name: "Lifecycle Strategy",
    outcome:
      "Map the full customer path and design the messages that move people along it, on purpose.",
    symbol: "◒",
    labNote: "Most “strategy” is just a posting schedule. This is not that.",
    accent: "pink",
  },
  {
    name: "Omnichannel Marketing",
    outcome:
      "Get email, SMS, and content working from one plan instead of three separate ones.",
    symbol: "⌇",
    accent: "blue",
  },
  {
    name: "Email + SMS",
    outcome:
      "Flows and campaigns built around behavior, not a content calendar you have to feed.",
    symbol: "✎",
    labNote: "Email and SMS should probably know each other.",
    accent: "cream",
  },
  {
    name: "Automation",
    outcome:
      "Systems that respond to what a customer does, not what quarter it is.",
    symbol: "⟲",
    accent: "butter",
  },
  {
    name: "Retention + Reactivation",
    outcome:
      "Turn one-time buyers into repeat customers, and win back the ones who went quiet.",
    symbol: "↺",
    accent: "pistachio",
  },
  {
    name: "Launch Strategy",
    outcome:
      "Pre-launch demand, launch-week execution, and a post-launch plan that doesn't just stop.",
    symbol: "▲",
    accent: "pink",
  },
  {
    name: "Customer Journey Optimization",
    outcome:
      "Find the exact points where interested people quietly become uninterested people.",
    symbol: "◇",
    labNote: "Conversion problems rarely announce themselves.",
    accent: "blue",
  },
  {
    name: "Conversion Optimization",
    outcome:
      "Test what's worth testing, and fix what testing was never going to fix.",
    symbol: "%",
    accent: "butter",
  },
];

export const outcomes = [
  {
    title: "Convert More",
    copy: "Turn more of the existing leads and audience you already have into paying customers.",
    accent: "pink" as Accent,
  },
  {
    title: "Retain Longer",
    copy: "Increase repeat purchases, renewals, upsells, engagement, and customer lifetime value.",
    accent: "blue" as Accent,
  },
  {
    title: "Recover Revenue",
    copy: "Reactivate dormant leads and customers, and find the lifecycle gaps where revenue quietly leaks out.",
    accent: "pistachio" as Accent,
  },
];

export const methodSteps = [
  {
    number: "01",
    title: "Diagnose",
    copy: "We audit the full customer journey and find where revenue is actually being lost.",
  },
  {
    number: "02",
    title: "Strategize",
    copy: "We build the lifecycle and channel plan around your customers, not a generic template.",
  },
  {
    number: "03",
    title: "Build",
    copy: "Flows, automations, and campaigns get built and connected across channels.",
  },
  {
    number: "04",
    title: "Launch",
    copy: "The system goes live, with a plan for launch week and the weeks after it.",
  },
  {
    number: "05",
    title: "Measure",
    copy: "We watch what customers actually do, not just what the dashboard summarizes.",
  },
  {
    number: "06",
    title: "Optimize",
    copy: "We fix what the data says is broken, in order of what it's actually costing you.",
  },
  {
    number: "07",
    title: "Scale",
    copy: "What works gets systematized, so growth doesn't depend on starting over each time.",
  },
];

export const qualificationGood = [
  "Existing audience",
  "Existing customers",
  "Validated offer",
  "Ready to improve conversion",
  "Values strategy",
  "Interested in retention",
  "Willing to look at data",
];

export const qualificationBad = [
  "Looking for random email writing",
  "Wants guaranteed overnight results",
  "No validated offer yet",
  "Wants execution without strategic input",
];

export const marginNotes = [
  "yep, we checked.",
  "look here ↑",
  "this matters.",
  "revenue leak.",
  "worth investigating.",
  "do not ignore this.",
  "interesting…",
  "there it is.",
  "customer behavior > opinions",
];
