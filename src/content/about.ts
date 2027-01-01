export const stack: { group: string; items: string[] }[] = [
  { group: "ai", items: ["LangGraph", "LangChain", "LlamaIndex", "MCP", "OpenAI", "Anthropic", "AWS Bedrock", "Pinecone", "ChromaDB", "Langfuse"] },
  { group: "backend", items: ["Node.js", "NestJS", "Hono", "Python", "FastAPI", "Postgres", "MongoDB", "DynamoDB", "Redis"] },
  { group: "frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui"] },
  { group: "cloud", items: ["AWS Lambda", "Step Functions", "SQS", "OpenSearch", "Docker", "GitHub Actions", "Vercel"] },
  { group: "web3", items: ["Sign-In With Ethereum", "wagmi", "viem"] },
];

/** How a project runs, shown as a commit history (oldest first). */
export const process: { hash: string; title: string; detail: string }[] = [
  { hash: "scope", title: "Agree what version one does", detail: "We talk through the problem and write down what is in and what waits." },
  { hash: "plan", title: "Design before code", detail: "I sketch the data, the services and the risky parts, and you see them first." },
  { hash: "build", title: "Build in small, visible steps", detail: "You get working links to try, not only status updates." },
  { hash: "ship", title: "Deploy and hand over", detail: "Code in your repository, deployment set up and notes on how to run it." },
];
