/**
 * Every claim here is backed by a public page or public repository, or was
 * stated by Arun. Do not add numbers, clients or outcomes without a source.
 * To hide a project, delete its entry: pages, sitemap and links follow.
 */
export type Project = {
  slug: string;
  name: string;
  /** One line, used on cards and as the meta description. */
  summary: string;
  /** Short factual paragraph for the detail page. */
  about: string;
  /** What is in it. */
  highlights: string[];
  tags: string[];
  kind: "product" | "open-source";
  status?: string;
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "zelvara",
    name: "Zelvara AI",
    summary:
      "A platform for building AI agents that ask a person before they act.",
    about:
      "Zelvara is my agent platform for agencies and business owners. You start from a template, test the agent by chatting with it, then publish it to a website widget, WhatsApp or Telegram.",
    highlights: [
      "Actions that change a booking, send a message or spend money can require a person to confirm first",
      "Test conversations are saved before you publish, and a release can be rolled back",
      "A step-by-step timeline shows what the agent did in each conversation",
      "Separate workspaces per client, with monthly usage limits",
    ],
    tags: ["AI agents", "Human approval", "WhatsApp", "Telegram", "Web widget"],
    kind: "product",
    live: "https://zelvara-ai.vercel.app",
  },
  {
    slug: "navorang",
    name: "NAVORANG",
    summary:
      "The website for my home-painting business in Ahmedabad and Gandhinagar.",
    about:
      "NAVORANG is a home-painting business I started in 2026. I build its website, which takes quote requests and lets a customer try colours before painting starts.",
    highlights: [
      "Quote request form and room-by-room estimates",
      "Colour preview for trying shades on a room",
      "Paint catalogue and a gallery of project types",
    ],
    tags: ["Own business", "Quote requests", "Colour preview", "Local SEO"],
    kind: "product",
    live: "https://navorang.com",
  },
  {
    slug: "trading-research-harness",
    name: "Trading research harness",
    summary:
      "A research and backtesting workspace for the Indian stock market.",
    about:
      "A personal project: one place to research stocks with AI help and to test an idea against past data before trusting it. It is still in development and does not place real orders.",
    highlights: [
      "Research agents that gather information on a stock",
      "Backtesting and paper trading",
      "Built for NSE and BSE first",
    ],
    tags: ["AI research agents", "Backtesting", "NSE and BSE"],
    kind: "product",
    status: "In development",
  },
  {
    slug: "aws-lambda-puppeteer-scraper",
    name: "Serverless web scraper",
    summary:
      "Scrape requests go through an API and a queue to headless browsers on AWS Lambda.",
    about:
      "An API accepts a scrape request, a queue holds it, and a worker runs a headless browser on Lambda and saves screenshots to S3.",
    highlights: [
      "Separate API and worker Lambda functions",
      "Job and result queues, with a dead-letter queue after three failed attempts",
      "Infrastructure defined in an AWS SAM template",
    ],
    tags: ["TypeScript", "AWS Lambda", "SQS", "S3", "AWS SAM", "Puppeteer"],
    kind: "open-source",
    repo: "https://github.com/arunkumar201/aws-lambda-puppeteer-scraper",
  },
  {
    slug: "gmail-client",
    name: "Gmail web client",
    summary: "Read, write and organise Gmail from a custom web app.",
    about:
      "A web client built on the Gmail API, with Google sign-in. It covers the day-to-day mail actions.",
    highlights: [
      "Read, compose, send and save drafts",
      "Labels, attachments and trash",
      "Google sign-in with Better Auth",
    ],
    tags: ["Next.js", "TypeScript", "Gmail API", "Better Auth", "Prisma", "Postgres"],
    kind: "open-source",
    live: "https://gmail-automation-1wcx.vercel.app",
    repo: "https://github.com/arunkumar201/gmail-automation",
  },
  {
    slug: "secure-video-player",
    name: "Paid video access",
    summary:
      "Only signed-in, paying users get a video link, and the link expires.",
    about:
      "A premium video site where the server checks payment status and then signs a short-lived link for the player.",
    highlights: [
      "Server-side premium check before a link is issued",
      "Signed video links that expire after 30 seconds",
      "Payments with Razorpay and video delivery with Bunny",
    ],
    tags: ["Next.js", "Hono", "Auth.js", "Drizzle", "Razorpay", "Bunny"],
    kind: "open-source",
    repo: "https://github.com/arunkumar201/secure-video-player",
  },
  {
    slug: "excel-to-postgres",
    name: "Excel to Postgres loader",
    summary: "Moves very large Excel files into Postgres quickly.",
    about:
      "A loader that reads large spreadsheets and writes them to Postgres with the COPY command. The repository's README reports 1 million rows by 100 columns in about 139 seconds on an M2 Mac with 16 GB of memory.",
    highlights: [
      "Fast Excel parsing with calamine",
      "Parallel loading with Postgres COPY",
      "A second version written in TypeScript on Bun",
    ],
    tags: ["Python", "Postgres", "pandas", "Bun"],
    kind: "open-source",
    repo: "https://github.com/arunkumar201/excel-postgresql",
  },
  {
    slug: "crypto-chat-assistant",
    name: "Crypto chat assistant",
    summary: "Ask about a coin in chat and get a live price or stats card.",
    about:
      "A chat assistant that uses tool calling to fetch market data and stream back a card instead of plain text.",
    highlights: [
      "Streaming answers with the Vercel AI SDK",
      "Tools for price and market statistics",
    ],
    tags: ["Next.js", "Vercel AI SDK", "Groq", "Zod"],
    kind: "open-source",
    live: "https://crypto-chatbot-arunp.vercel.app",
    repo: "https://github.com/arunkumar201/ai-crypto-chatbot",
  },
  {
    slug: "product-data-catalog",
    name: "Product data catalogue",
    summary: "A signed-in product catalogue with filters and pagination.",
    about:
      "A compact catalogue app: sign in, filter the product list and open a product's detail page. Filter state lives in the URL.",
    highlights: [
      "Sign-in with NextAuth",
      "Filters and pagination kept in the URL",
      "Product detail pages",
    ],
    tags: ["Next.js", "Prisma", "Postgres", "NextAuth"],
    kind: "open-source",
    live: "https://b2b-data-catalog-app.vercel.app",
    repo: "https://github.com/arunkumar201/b2b-data-catalog-app",
  },
  {
    slug: "property-search",
    name: "Property search",
    summary: "Search property listings by location, with filters.",
    about:
      "A property marketplace front end and data layer with location search, filters and pagination.",
    highlights: ["Location search", "Filters and pagination", "Validated input with Zod"],
    tags: ["Next.js", "MongoDB", "Mongoose", "Zod"],
    kind: "open-source",
    repo: "https://github.com/arunkumar201/property-marketplace",
  },
  {
    slug: "wallet-sign-in",
    name: "Wallet sign-in",
    summary: "Log in to a web app with a crypto wallet.",
    about:
      "A small working example of Sign-In With Ethereum in a Next.js app.",
    highlights: ["Sign-In With Ethereum", "Sessions with NextAuth"],
    tags: ["Next.js", "wagmi", "viem", "NextAuth"],
    kind: "open-source",
    live: "https://web3-siwe.vercel.app",
    repo: "https://github.com/arunkumar201/web3-siwe",
  },
];

export const featuredProjects = projects.filter((p) => p.kind === "product");
export const openSourceProjects = projects.filter((p) => p.kind === "open-source");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
