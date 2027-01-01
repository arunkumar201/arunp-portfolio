import type { Metadata } from "next";

import { ContactBlock } from "@/components/contact/contact-block";
import { Hero } from "@/components/home/hero";
import { ProcessLog } from "@/components/home/process-log";
import { WorkSection } from "@/components/home/work-section";
import { Workspace } from "@/components/home/workspace";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Freelance AI and full-stack developer",
    description: site.description,
    path: "/",
  }),
  title: { absolute: site.title },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Workspace />
      <WorkSection />
      <ProcessLog />
      <ContactBlock />
    </>
  );
}
