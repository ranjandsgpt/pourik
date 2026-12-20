import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/disclaimer" },
  title: "Disclaimer — Pourik",
  description:
    "Important notes on Pourik products, pictures and trademarks.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <h2>Products and pictures</h2>
      <p>
        Pourik products are not on sale yet. Pictures on this Website show
        Pourik designs before launch, and final products may differ. Prices,
        availability and seller details will be published before any sale.
      </p>

      <h2>Trademarks</h2>
      <p>
        Pourik is an independent business. Any third-party names on this
        Website are trademarks of their respective owners and do not imply any
        affiliation or endorsement.
      </p>

      <h2>General information only</h2>
      <p>
        Content on this Website is general information about Pourik and its
        products. It is not legal, tax, accounting or investment advice.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <a href={`mailto:${site.email}`}>{site.email}</a>. See also our{" "}
        <Link href="/terms">Terms of Use</Link> and{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
