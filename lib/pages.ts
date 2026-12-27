import type { Row } from "@/components/Rows";
import { company, planFeatures } from "./content";

// The words on every page except the homepage. All of it is sample text to replace before launch.

/** Homepage sections that a page can show again. */
export type HomeSection = "platform" | "sessions" | "markets" | "copy" | "plans" | "news" | "clients" | "steps";
export type Photo = "duo" | "man" | "woman" | "phone" | "tablet";

export type Block =
  | { kind: "rows"; title: string; items: Row[] }
  | { kind: "columns"; title: string; items: { title: string; text: string }[] }
  | { kind: "questions"; title: string; items: { question: string; answer: string }[] }
  | { kind: "photo"; title: string; text: string; photo: Photo; alt: string }
  | { kind: "home"; section: HomeSection }
  | { kind: "instruments" }
  | { kind: "contact" };

export type Page = { slug: string; name: string; title: string; intro: string; blocks: Block[] };

const moneyQuestions = [
  { question: "How do I open an account?", answer: "Choose Sign up, add your details and confirm your email address. You can look around the platform before you deposit." },
  { question: "How do I add money?", answer: "Use a debit or credit card, a bank transfer or a crypto wallet. Card deposits usually show first. Bank transfers depend on your bank." },
  { question: "How do I take money out?", answer: "Open your wallet, choose Withdraw and pick where the money should go. We may ask you to confirm your identity first." },
];
const planQuestions = [
  { question: "How do I choose a plan?", answer: "Each plan is set by the amount you want to trade with. Pick the range that matches the capital you are comfortable putting at risk." },
  { question: "Can I change my plan later?", answer: "Yes. Add funds to reach the next range, or ask support to help you move to a smaller plan." },
];
const tradingQuestions = [
  { question: "What can I trade?", answer: "Stocks, metals, ETFs, IPOs, securities and bonds. What you see depends on where you live and the account you hold." },
  { question: "How does copy trading work?", answer: "You choose a trader and an amount. When they trade, your account repeats the trade in proportion. You can pause or stop at any time." },
  { question: "Can I lose money?", answer: "Yes. Prices can fall as well as rise, and copied trades can lose too. Only trade with money you can afford to lose." },
];

export const pages: Page[] = [
  {
    slug: "about",
    name: "About Ravenbase",
    title: "Trading should make sense to the person doing it",
    intro: "Ravenbase puts your wallet, live prices, plans and experienced traders in one place, so each decision starts with a clear view.",
    blocks: [
      { kind: "photo", title: "Built by people who trade", text: "We started with a simple frustration. Prices were in one app, money in another and good advice somewhere else. Ravenbase brings the three together and keeps the screen quiet, so you can think.", photo: "duo", alt: "Two men in business clothes talking over a laptop" },
      {
        kind: "rows",
        title: "What we hold ourselves to",
        items: [
          { icon: "shield", title: "Transparency", text: "You see what a trade costs and what it risks before you place it.", tags: ["Clear costs", "Clear risks"] },
          { icon: "lock", title: "Security", text: "Client money and company money are kept apart, and every account is protected at sign in.", tags: ["Separate funds", "Protected sign in"] },
          { icon: "steps", title: "Education", text: "The reasoning behind a trade is worth as much as the trade, so we show both.", tags: ["Market context", "Shared strategies"] },
        ],
      },
      { kind: "columns", title: "How we got here", items: [{ title: "The idea", text: "A small team sets out to put a wallet, live prices and trader insight on one screen." }, { title: "The platform", text: "The first version opens with stocks and metals. Copy trading follows." }, { title: "Today", text: "Six kinds of instruments, four plans and a globe that shows which markets are open." }] },
    ],
  },
  {
    slug: "why-ravenbase",
    name: "Why traders choose us",
    title: "Four reasons to trade from a calmer place",
    intro: "Oversight, speed, security and support are part of every account, on every plan.",
    blocks: [
      {
        kind: "rows",
        title: "What comes with every account",
        items: [
          { icon: "shield", title: "Oversight", text: `The ${company.regulator} sets the rules for how we treat clients and report on their money.`, tags: [`Licence ${company.licence}`, `Audited by ${company.auditor}`] },
          { icon: "bolt", title: "Speed", text: "Orders go out the moment you confirm them, with the price in front of you.", tags: ["One click orders", "Live prices"] },
          { icon: "bank", title: "Separate funds", text: `Your money is held at ${company.bank}, apart from the money that runs our business.`, tags: ["Segregated", "Reconciled daily"] },
          { icon: "chat", title: "Support", text: "Real people answer, at any hour, about anything on your account.", tags: ["24/7", "Live chat"] },
        ],
      },
      { kind: "photo", title: "Your trading day, on one screen", text: "Check your wallet, read what moved overnight, see which exchanges are open and place a trade, without switching between tabs.", photo: "woman", alt: "A woman reading market charts on a laptop" },
      { kind: "home", section: "platform" },
    ],
  },
  {
    slug: "clients",
    name: "Client experiences",
    title: "What it is like to trade with us",
    intro: "Sample reviews and figures, until real ones take their place.",
    blocks: [
      { kind: "home", section: "clients" },
      { kind: "columns", title: "Different traders, different needs", items: [{ title: "New traders", text: "They start small, copy a trader they understand and learn from each trade as it happens." }, { title: "Active investors", text: "They keep several markets in one view and move between them during the day." }, { title: "Institutions", text: "They want structure: clear records, steady execution and someone to call." }] },
    ],
  },
  {
    slug: "instruments",
    name: "Instruments",
    title: "Six markets, one account",
    intro: "Spread your money across companies, commodities, funds and fixed income without opening another account.",
    blocks: [
      { kind: "instruments" },
      { kind: "questions", title: "Before you trade", items: tradingQuestions },
    ],
  },
  {
    slug: "copy-trading",
    name: "Copy trading",
    title: "Follow a trader, keep control",
    intro: "Your account repeats the trades of someone more experienced. You decide who, how much and for how long.",
    blocks: [
      {
        kind: "rows",
        title: "How copying works",
        items: [
          { title: "Compare traders", text: "Look at how each one trades: what they buy, how long they hold and how much they risk." },
          { title: "Set your amount", text: "Choose how much of your wallet follows them. The rest stays untouched." },
          { title: "Stay in charge", text: "Pause, change the amount or stop whenever you like. Past results do not promise future ones." },
        ],
      },
      { kind: "home", section: "copy" },
      { kind: "questions", title: "Common questions", items: tradingQuestions.slice(1) },
    ],
  },
  {
    slug: "plans",
    name: "Plans",
    title: "Start where you are, move up when you are ready",
    intro: "Four plans, set by the capital you trade with.",
    blocks: [
      { kind: "home", section: "plans" },
      { kind: "rows", title: "What every plan includes", items: ["Trade the instruments that are open to your account and region.", "Follow your balance, open trades and results on one dashboard.", "Read live prices, movers and market heat as they change.", "Ask our team about anything on your account."].map((text, i) => ({ title: planFeatures[i], text })) },
      { kind: "questions", title: "Choosing a plan", items: planQuestions },
    ],
  },
  {
    slug: "markets",
    name: "Live market",
    title: "See what is moving, and by how much",
    intro: "An index, the day's movers and a heat map, side by side.",
    blocks: [
      { kind: "home", section: "markets" },
      { kind: "columns", title: "How to read this page", items: [{ title: "The line", text: "The index over the range you pick. Move across it to read the price at any point." }, { title: "The movers", text: "The most active names, the largest companies and the biggest gains of the day." }, { title: "The heat map", text: "Green rose and red fell. The darker the shade, the bigger the move." }] },
    ],
  },
  {
    slug: "exchanges",
    name: "World exchanges",
    title: "Somewhere, a market is about to open",
    intro: "Thirteen major exchanges, their local time and how long until each one opens or closes.",
    blocks: [
      { kind: "home", section: "sessions" },
      { kind: "columns", title: "Why opening hours matter", items: [{ title: "More buyers and sellers", text: "Trading is usually busiest while an exchange is open, which can make prices easier to get." }, { title: "Overlaps", text: "When two regions are open together, news travels between them quickly." }, { title: "Gaps", text: "Prices can jump between one day's close and the next day's open." }] },
    ],
  },
  {
    slug: "news",
    name: "Headlines",
    title: "What is shaping prices",
    intro: "Sample headlines, until a live news feed takes their place.",
    blocks: [
      { kind: "home", section: "news" },
      { kind: "columns", title: "What we cover", items: [{ title: "Companies", text: "Results, new products and the decisions that move a share price." }, { title: "Economies", text: "Inflation, interest rates and jobs, and what they mean for your holdings." }, { title: "Commodities and crypto", text: "Gold, oil and digital assets, with the reasons behind the move." }] },
    ],
  },
  {
    slug: "contact",
    name: "Contact",
    title: "Talk to a person",
    intro: "Write, call or visit. These contact details are samples, so messages will not reach anyone yet.",
    blocks: [
      { kind: "contact" },
      { kind: "questions", title: "You might be looking for", items: moneyQuestions },
    ],
  },
  {
    slug: "support",
    name: "Support",
    title: "Help at any hour",
    intro: "Markets do not all sleep at the same time, and neither does our support team.",
    blocks: [
      {
        kind: "rows",
        title: "Ways to get help",
        items: [
          { icon: "chat", title: "Live chat", text: "Best for quick questions while you are trading. Open it from your dashboard." },
          { icon: "mail", title: "Email", text: `Best for anything with documents. Write to ${company.email}.` },
          { icon: "bolt", title: "Urgent account help", text: "If you think someone else has used your account, change your password and contact us at once." },
        ],
      },
      { kind: "questions", title: "Quick answers", items: [...moneyQuestions, ...planQuestions] },
    ],
  },
  {
    slug: "partners",
    name: "Partners and advertising",
    title: "Grow with Ravenbase",
    intro: "For educators, publishers and businesses whose audience cares about markets.",
    blocks: [
      {
        kind: "rows",
        title: "Ways to work together",
        items: [
          { icon: "swap", title: "Referral partners", text: "Introduce new traders to Ravenbase and follow each referral on a shared report." },
          { icon: "news", title: "Advertising", text: "Reach people while they read about markets, in clearly labeled placements." },
          { icon: "grid", title: "Education", text: "Build lessons and events with our team for people who are new to trading." },
        ],
      },
      { kind: "photo", title: "Tell us about your audience", text: "Send a short note about who you reach and what you have in mind. We will come back with ideas that suit both sides.", photo: "tablet", alt: "A tablet showing candlestick charts beside a trading screen" },
    ],
  },
  {
    slug: "services",
    name: "Services and projects",
    title: "What we do, and what we are building next",
    intro: "The services behind your account today, and the projects on our list.",
    blocks: [
      {
        kind: "rows",
        title: "Services today",
        items: [
          { icon: "chart", title: "Live trading", text: "Prices, charts and orders for six kinds of instruments." },
          { icon: "steps", title: "Wealth management", text: "Plans that match your goals and the capital you want to use." },
          { icon: "swap", title: "Copy trading", text: "A way to follow experienced traders with an amount you set." },
        ],
      },
      { kind: "columns", title: "Projects ahead", items: [{ title: "Price alerts", text: "A message when a price reaches the level you choose." }, { title: "Trading journal", text: "A record of each trade and why you made it, kept beside the result." }, { title: "Mobile app", text: "The same calm view, in your pocket." }] },
    ],
  },
  {
    slug: "help",
    name: "Help center",
    title: "Find your way around",
    intro: "Short guides to the things people ask about most.",
    blocks: [
      { kind: "home", section: "steps" },
      { kind: "questions", title: "Your account and money", items: moneyQuestions },
      { kind: "questions", title: "Trading and copying", items: tradingQuestions },
    ],
  },
  {
    slug: "faqs",
    name: "FAQs",
    title: "Questions, answered plainly",
    intro: "If yours is not here, our support team can help.",
    blocks: [
      { kind: "questions", title: "Accounts and money", items: moneyQuestions },
      { kind: "questions", title: "Plans", items: planQuestions },
      { kind: "questions", title: "Trading", items: tradingQuestions },
    ],
  },
];

/** Two or three facts for each market on the Instruments page. */
export const instrumentFacts: Record<string, string[]> = {
  stocks: ["Own a share of a single company", "Prices follow results and news", "Trade while the exchange is open"],
  metals: ["Gold, silver and platinum", "Often held to balance other investments", "Prices move with the dollar and inflation"],
  etfs: ["Many assets in one trade", "Follow an index, a sector or a theme", "Bought and sold like a stock"],
  ipos: ["Companies new to the exchange", "Early prices can swing sharply", "Read the offer documents first"],
  securities: ["Stocks, bonds and options", "Combine them to match your goals", "Compare them side by side"],
  bonds: ["Lend to governments and companies", "Regular interest until the end date", "Prices usually fall when rates rise"],
};
