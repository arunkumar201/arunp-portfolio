import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/work/page-intro";
import { StackTree } from "@/components/work/stack-tree";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Arun Kumar is an AI and full-stack engineer in Ahmedabad, India, with 3.5+ years of experience in TypeScript, Python and AWS.",
  path: "/about",
});

const TEXT_LINK = "font-semibold underline underline-offset-4";

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About me">
        <div className="mt-6 max-w-[62ch] space-y-5 text-lg sm:text-xl">
          <p>
            I am {site.name}, an {site.role} based in {site.location}. I have {site.experience} of
            experience and work mostly in TypeScript and Python.
          </p>
          <p>
            I build AI agents, tools that answer from your own documents (RAG), web apps and serverless
            backends on AWS.
          </p>
          <p>
            I also run{" "}
            <Link href="/work/navorang" className={TEXT_LINK}>
              NAVORANG
            </Link>
            , a home-painting business, and build its website myself. I write about software on{" "}
            <a href={site.social.blog} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              my Hashnode blog
            </a>
            .
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild>
            <Link href="/contact">Start a project</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer">
              Read my resume <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </PageIntro>
      <Section id="stack" title="What I work with">
        <StackTree />
      </Section>
    </>
  );
}
