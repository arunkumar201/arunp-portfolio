/** Single source of truth for identity, contact links and navigation. */
export const site = {
  name: "Arun Kumar",
  handle: "arun",
  role: "AI and full-stack engineer",
  location: "Ahmedabad, India",
  timeZone: "Asia/Kolkata",
  experience: "3.5+ years",
  url: "https://arunp-portfolio.vercel.app",
  title: "Arun Kumar | Freelance AI and full-stack developer",
  description:
    "Freelance AI and full-stack developer in Ahmedabad, India. AI agents, web apps, APIs and AWS serverless backends in TypeScript and Python.",
  email: "arunkumar9825@gmail.com",
  /** Existing Tally contact form. */
  formId: "3X4LGe",
  resumeUrl:
    "https://drive.google.com/file/d/1tYqQAAXJmRw4PPV-K7hKx5qm3A8mNfo8/view?usp=sharing",
  googleVerification: "G5RQAsPLO46HvfhsoxL2jKvRZUgpJWHNaCNgtKfwMnA",
  social: {
    github: "https://github.com/arunkumar201",
    linkedin: "https://www.linkedin.com/in/arunkumarp2020",
    x: "https://twitter.com/arunkp23",
    blog: "https://arunp.hashnode.dev",
  },
} as const;

export const formUrl = `https://tally.so/r/${site.formId}`;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
