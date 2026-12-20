import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Blocks";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About — Pourik",
  description:
    "What Pourik means: Pūr, Sanskrit for to fill completely, and Ik, the first unit of value. Together, the overflow of wealth. The story behind Pourik's tumblers, bottles and home decor.",
};

export default function AboutPage() {
  return (
    <div className="container-px mx-auto max-w-6xl py-20">
      <Eyebrow>About Pourik</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
        What does Pourik mean?
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        We built our name from two old roots. Put together, they make one idea:
        the overflow of wealth.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-paper p-8">
          <div className="font-display text-5xl font-semibold text-brand">Pour</div>
          <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Sanskrit abundance
          </p>
          <p className="mt-4 text-muted">
            In Sanskrit, <em>pūr</em> (पूर्) or <em>pūra</em> (पूर) does not
            mean an empty spill. It means to fill completely: fullness,
            abundance, overflowing. Something that is <em>pūrita</em> has been
            made full, intensified, spread over. Like the English word pour, it
            is a steady, heavy stream that fills everything it reaches.
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-paper p-8">
          <div className="font-display text-5xl font-semibold text-accent">Ik</div>
          <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-accent">
            The unit of value
          </p>
          <p className="mt-4 text-muted">
            In Punjabi and Hindi, <em>ik</em> (ਇੱਕ) means one: the first,
            foundational unit that every count and every trade begins with. In
            ancient Mayan, <em>Ik&apos;</em> is wind and breath, the flow that
            keeps life moving.
          </p>
        </div>
      </div>

      <h2 className="mt-16 font-display text-2xl font-semibold">Pūr + Ik</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-line p-6">
          <div className="font-display text-xl font-semibold text-brand">
            The overflow of wealth
          </div>
          <p className="mt-2 text-sm text-muted">
            A steady stream of value that keeps flowing, the way breath keeps
            life moving.
          </p>
        </div>
        <div className="rounded-2xl border border-line p-6">
          <div className="font-display text-xl font-semibold text-brand">
            To fill the unit
          </div>
          <p className="mt-2 text-sm text-muted">
            Take one unit of value and keep filling it until it overflows. In
            business terms, that is compounding.
          </p>
        </div>
      </div>

      <p className="mt-10 max-w-3xl text-lg text-muted">
        That is the idea behind every Pourik piece: one cup, one bottle, one
        name, filled with care until it overflows. We make drinkware and home
        decor meant for daily use, and we personalise each one so it belongs to
        the person who carries it.
      </p>
      <p className="mt-4 max-w-3xl text-xs text-muted">
        The meaning of our name describes our ambition. It is not a promise of
        any financial return.
      </p>

      <div className="mt-16 rounded-3xl border border-line bg-paper px-8 py-12 text-center">
        <h2 className="font-display text-2xl font-semibold">See what we make</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Tumblers, bottles, home decor and gifts. The store is coming soon.
        </p>
        <Link
          href="/#make"
          className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark"
        >
          What we make
        </Link>
      </div>
    </div>
  );
}
