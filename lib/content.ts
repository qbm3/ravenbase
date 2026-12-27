// Homepage copy.

/** Made-up company details, used all over the page. Replace every one before launch, then remove `sampleNote`. */
export const company = {
  legalName: "Ravenbase Example Ltd",
  regulator: "Sample Financial Authority",
  licence: "000000",
  auditor: "Example Audit",
  bank: "Example Bank",
  address: "100 Example Street, Sample City",
  email: "support@example.com",
  phone: "+1 202 555 0100",
  hours: "8am to 5pm, Monday to Friday",
};
export const clientFigures = { rating: "4.9", clients: "15k+" };
export const sampleNote = "This is a preview. Company details, page text, headlines and prices below the ticker are samples.";
import type { IconName } from "@/components/Icon";

export type NavLink = { label: string; href: string; note: string; icon: IconName };
export type NavItem = { label: string; href: string; icon: IconName } | { label: string; intro: string; links: NavLink[] };

export const navItems: NavItem[] = [
  {
    label: "Company",
    intro: "Who we are and who we work with.",
    links: [
      { label: "About Ravenbase", href: "/about", icon: "bird", note: "Our values and our mission" },
      { label: "Why traders choose us", href: "/why-ravenbase", icon: "shield", note: "Oversight, speed and security" },
      { label: "Our clients", href: "/clients", icon: "chat", note: "New traders to institutions" },
    ],
  },
  {
    label: "Trading",
    intro: "What you can trade, and how to go about it.",
    links: [
      { label: "Instruments", href: "/instruments", icon: "grid", note: "Stocks, metals, ETFs, IPOs and bonds" },
      { label: "Copy trading", href: "/copy-trading", icon: "swap", note: "Follow experienced traders" },
      { label: "Plans", href: "/plans", icon: "steps", note: "Four plans, set by capital" },
    ],
  },
  {
    label: "Markets",
    intro: "What is moving, and where it is open.",
    links: [
      { label: "Live market", href: "/markets", icon: "chart", note: "Movers and market heat" },
      { label: "World exchanges", href: "/exchanges", icon: "globe", note: "Opening hours on the globe" },
      { label: "Headlines", href: "/news", icon: "news", note: "What is shaping prices" },
    ],
  },
  { label: "Contact", href: "/contact", icon: "mail" },
  { label: "Support", href: "/support", icon: "chat" },
];

export const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Protected trading environment", text: "Your money is kept apart from ours." },
  { icon: "globe", title: "Worldwide market access", text: "Follow major exchanges in four regions." },
  { icon: "chat", title: "Round-the-clock customer support", text: "Talk to a person, day or night." },
];

export const instruments = [
  { name: "Stocks", image: "stocks", text: "Companies from the world’s major exchanges, open to you from one account.", action: "Trade stocks" },
  { name: "Metals", image: "metals", text: "Gold (XAU), silver (XAG), platinum (XPT) and more.", action: "Trade metals" },
  { name: "ETFs", image: "etfs", text: "One trade, many assets. Diversify with exchange-traded funds.", action: "Trade ETFs" },
  { name: "IPOs", image: "ipos", text: "Be early to high-growth companies going public.", action: "Trade IPOs" },
  { name: "Securities", image: "securities", text: "Stocks, bonds and options, traded side by side.", action: "Trade securities" },
  { name: "Bonds", image: "bonds", text: "Steadier, more predictable income from governments and companies.", action: "Trade bonds" },
] as const;

export const reasons: { icon: IconName; title: string; text: string; tags: string[] }[] = [
  { icon: "shield", title: "Regulated from the start", text: `The ${company.regulator} oversees how we handle your investments.`, tags: [`Licence ${company.licence}`, `Audited by ${company.auditor}`] },
  { icon: "bolt", title: "Speed when it counts", text: "Your orders are filled fast and precisely, even when the market is moving.", tags: ["Fast fills", "Low latency"] },
  { icon: "bank", title: "Separate, secure funds", text: `Your money is held at ${company.bank}, away from our balance sheet.`, tags: ["Segregated", `Held at ${company.bank}`] },
  { icon: "chat", title: "Support that never closes", text: "Contact our team at any hour with any account question.", tags: ["24/7", "Live chat"] },
];

export const plans = [
  { name: "Standard", range: "$1,000–$4,999" },
  { name: "Classic", range: "$5,000–$9,999" },
  { name: "Premium", range: "$10,000–$50,000" },
  { name: "Elite", range: "$50,000–$500,000" },
];
export const planFeatures = ["Available instruments", "Dashboard tracking", "Market tools", "Account support"];

// Sample headlines. Replace with a news feed before launch.
export const leadStories = [
  { image: "phone", alt: "A hand holding a phone with a price chart", title: "Bitcoin touches $50,000 just before Christmas, with a large options expiry still to come", topic: "Bitcoin", age: "2 days ago" },
  { image: "tablet", alt: "A tablet showing candlestick charts beside a trading screen", title: "S&P 500 closes in on a record as the year-end rally gathers pace", topic: "S&P 500", age: "2 days ago" },
];
export const stories = [
  { title: "Nvidia falls 4.6% as chip export worries deepen", topic: "Nvidia", age: "4 days ago" },
  { title: "Gold holds below $3,700 ahead of inflation figures", topic: "Gold", age: "6 days ago" },
  { title: "Dollar heads for its strongest year since 2022", topic: "US dollar", age: "2 days ago" },
  { title: "European shares extend their rally as defense stocks climb", topic: "STOXX 600", age: "5 days ago" },
];

export const quotes = [
  { name: "Jane Doe", role: "New trader", text: "Everything I check each day, my wallet, plans and market activity, sits on one clear dashboard." },
  { name: "John Doe", role: "Investor and trader", text: "Exploring new markets used to feel like too much. With the tools and information together, I stay organized." },
  { name: "Alex Sample", role: "Institutional trader", text: "I can watch the markets that interest me and act on my own research, with more structure than before." },
];

export const steps = [
  { title: "Register", text: "Create an account and add your details." },
  { title: "Deposit", text: "Fund your wallet to activate a plan." },
  { title: "Trade and invest", text: "Trade, invest or copy an expert." },
];

export const footerGroups: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Resources", links: [{ label: "Partners and advertising", href: "/partners" }, { label: "Services and projects", href: "/services" }, { label: "Help center", href: "/help" }, { label: "Contact us online", href: "/contact" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "FAQs", href: "/faqs" }] },
];

export const contact = [
  ["Address", company.address],
  ["Email", company.email],
  ["Phone", company.phone],
  ["Office hours", company.hours],
] as const;

export const legal = [
  ["Regulatory information", `${company.legalName} trades as Ravenbase and is authorized by the ${company.regulator}, licence ${company.licence}. Confirm our status on the regulator’s public register.`],
  ["Our markets", "One Ravenbase account gives access to stocks, ETFs, metals, bonds, IPOs, forex and crypto. Instruments, trading conditions and account features depend on where you live and the account you hold."],
  ["Risk disclosure", "Trading carries significant risk and does not suit every investor. Prices can move sharply and you may lose some or all of the money you invest. Leverage and margin increase losses as well as profits. Consider your finances, goals, experience and tolerance for risk, trade only with money you can afford to lose, and take independent advice if you need it."],
  ["General disclaimer", "Information on this website is not investment advice, a recommendation or an offer to buy or sell. Prices and analysis can change without notice. Past performance does not indicate future results, and you are responsible for your own trading decisions."],
] as const;
