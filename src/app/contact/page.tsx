import type { Metadata } from "next";

import { ContactBlock } from "@/components/contact/contact-block";
import { ContactDetails } from "@/components/contact/contact-details";
import { Container } from "@/components/layout/container";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Arun Kumar, a freelance AI and full-stack developer in Ahmedabad, India, about an AI agent, web app, API or AWS backend.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Container className="py-12 sm:py-20">
        <h1 className="text-5xl font-extrabold sm:text-7xl">Contact me</h1>
        <p className="mt-5 max-w-[56ch] text-lg text-muted-foreground sm:text-xl">
          Use the form or send an email. Both reach me directly.
        </p>
      </Container>
      <ContactBlock />
      <Container className="py-14 sm:py-20">
        <h2 className="mb-8 text-3xl font-extrabold sm:text-4xl">Where to find me</h2>
        <ContactDetails />
      </Container>
    </>
  );
}
