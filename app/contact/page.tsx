import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact — Pourik",
  description:
    "Contact Pourik about our tumblers, bottles, home decor, personalised pieces or gifts.",
};

export default function ContactPage() {
  return (
    <div className="container-px mx-auto max-w-3xl py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">
        Contact
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
        Say hello to Pourik.
      </h1>
      <p className="mt-6 text-lg text-muted">
        Questions about our pieces, personalisation or gifts? Want to hear when
        the store opens? Send us a note.
      </p>

      <div className="mt-12">
        <ContactForm />
      </div>

      <div className="mt-12 border-t border-line pt-8 text-sm text-muted">
        Prefer email? Reach us directly at{" "}
        <a href="mailto:hello@pourik.com" className="font-medium text-brand">
          hello@pourik.com
        </a>
        .
      </div>
    </div>
  );
}
