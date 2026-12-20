import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/Blocks";
import { collections } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/brands" },
  title: "Our Brands — Pourik",
  description:
    "Pourik product lines: custom tumblers, bottles, home decor and gifts. Coming soon.",
};

export default function BrandsPage() {
  return (
    <div className="container-px mx-auto max-w-6xl py-20">
      <Eyebrow tone="accent">Our Brands</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
        Pieces you keep using, with your name on them.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        Pourik is building its first product lines: drinkware, home decor and
        gifts, each one ready to personalise.
      </p>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {collections.map((c) => (
          <li key={c.name} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <Image src={c.img} alt={c.alt} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                Coming soon
              </span>
              <h2 className="mt-3 font-display text-xl font-semibold">{c.name}</h2>
              <p className="mt-1 text-sm text-muted">{c.line}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-3xl text-xs text-muted">
        No products are on sale through this website yet. Product details,
        prices, seller information, and return, refund and grievance policies
        will be published here before any sale, as required under the Consumer
        Protection (E-Commerce) Rules, 2020.
      </p>

      <div className="mt-16 rounded-3xl border border-line bg-paper px-8 py-12 text-center">
        <h2 className="font-display text-2xl font-semibold">
          Want to hear when we launch?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Leave your email and we&apos;ll send one note when the store opens.
        </p>
        <Link
          href="/#notify"
          className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark"
        >
          Get notified
        </Link>
      </div>
    </div>
  );
}
