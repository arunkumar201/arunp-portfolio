export type Service = {
  slug: string;
  name: string;
  /** Used in page titles, e.g. "AI agent development". */
  seoName: string;
  /** Terminal-style short id. */
  command: string;
  summary: string;
  includes: string[];
  goodFit: string[];
  tools: string[];
  /** Slugs in projects.ts that show this kind of work. */
  proof: string[];
};

export const services: Service[] = [
  {
    slug: "ai-agents",
    name: "AI agents and LLM features",
    seoName: "AI agent development",
    command: "agents",
    summary:
      "An agent or AI feature that does one real job in your product, with a person in control of the risky steps.",
    includes: [
      "Agents that call your tools and APIs",
      "Answers from your own documents (RAG)",
      "Approval steps and a record of what the agent did",
      "Web chat, WhatsApp or Telegram as the front door",
    ],
    goodFit: [
      "Your team answers the same questions or repeats the same steps all day",
      "You have a prototype prompt and need it to work reliably in a product",
    ],
    tools: ["LangGraph", "LangChain", "MCP", "OpenAI", "Anthropic", "AWS Bedrock", "Langfuse"],
    proof: ["zelvara", "crypto-chat-assistant"],
  },
  {
    slug: "web-apps",
    name: "Web apps and SaaS",
    seoName: "Next.js and React web app development",
    command: "webapps",
    summary:
      "A web product from first screen to deployment: sign-in, payments, dashboards and the data behind them.",
    includes: [
      "React and Next.js front ends",
      "Sign-in, roles and payments",
      "Dashboards and internal tools",
      "Search-friendly marketing pages",
    ],
    goodFit: [
      "You need a first version that real users can try",
      "Your current app is slow or hard to change",
    ],
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Prisma"],
    proof: ["navorang", "gmail-client", "secure-video-player", "product-data-catalog"],
  },
  {
    slug: "apis-backends",
    name: "APIs and backends",
    seoName: "Node.js and Python backend development",
    command: "backends",
    summary:
      "The server side of your product: APIs, databases, queues and background jobs.",
    includes: [
      "REST APIs in Node.js or Python",
      "Database design in Postgres or MongoDB",
      "Queues, scheduled jobs and live updates",
      "Third-party integrations",
    ],
    goodFit: [
      "Your front end is ready and needs a dependable API",
      "Slow or long-running work is blocking your app",
    ],
    tools: ["Node.js", "NestJS", "Hono", "FastAPI", "Postgres", "MongoDB", "Redis"],
    proof: ["gmail-client", "property-search", "excel-to-postgres"],
  },
  {
    slug: "aws-serverless",
    name: "AWS serverless and automation",
    seoName: "AWS serverless development",
    command: "cloud",
    summary:
      "Backends and automations on AWS that you do not have to babysit as servers.",
    includes: [
      "Lambda, API Gateway, SQS and S3",
      "Step Functions for multi-step jobs",
      "DynamoDB and OpenSearch",
      "Infrastructure defined as code and CI pipelines",
    ],
    goodFit: [
      "Your workload is bursty and a fixed server sits idle",
      "A manual process should run on its own",
    ],
    tools: ["AWS Lambda", "Step Functions", "DynamoDB", "AWS SAM", "Docker", "GitHub Actions"],
    proof: ["aws-lambda-puppeteer-scraper"],
  },
  {
    slug: "data-scraping",
    name: "Data pipelines and scraping",
    seoName: "Web scraping and data pipeline development",
    command: "data",
    summary:
      "Collect, clean and load data so your team can use it instead of copying it by hand.",
    includes: [
      "Browser-based scraping at a pace the source allows",
      "Large file imports",
      "Scheduled pipelines with retries",
      "LLM-assisted extraction and classification",
    ],
    goodFit: [
      "Someone copies data between sites and spreadsheets",
      "Imports take hours or fail halfway",
    ],
    tools: ["Puppeteer", "Python", "TypeScript", "Postgres", "SQS"],
    proof: ["aws-lambda-puppeteer-scraper", "excel-to-postgres"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
