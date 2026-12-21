import Image from "next/image";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/Blocks";
import EngravePreview from "@/components/EngravePreview";
import Film from "@/components/Film";
import NotifyForm from "@/components/NotifyForm";
import { brandThemeDisclaimer, collections } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* Hero with the film */}
      <section className="bg-ink text-white">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-10 py-16 md:grid-cols-[2fr_3fr] md:py-20">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-brand">
              The Pourik store is coming soon
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Tumblers, bottles and home pieces, made to be yours.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/75">
              Pourik makes custom drinkware and home decor. Every piece can
              carry a name, engraved one by one.
            </p>
            <a
              href="#notify"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark"
            >
              Tell me when it opens
            </a>
            <p className="mt-6 max-w-lg text-xs text-white/60">{brandThemeDisclaimer}</p>
          </div>
          <div className="min-w-0">
            <Film />
          </div>
        </div>
      </section>

      {/* What Pourik makes */}
      <section id="make" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          What Pourik makes
        </h2>
        <p className="mt-3 text-muted">
          Product pages open as each piece goes on sale.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-2xl border border-line bg-paper">
              <Image
                src={c.img}
                alt={c.alt}
                width={800}
                height={600}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted">{c.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Personalisation */}
      <section id="personalise" className="scroll-mt-20 bg-ink text-white">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-10 py-20 md:grid-cols-[3fr_2fr]">
          <Image
            src="/media/engrave.jpg"
            alt="A navy Pourik bottle being laser engraved with the name Aria"
            width={1180}
            height={500}
            className="w-full rounded-2xl object-cover"
          />
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Personalised, one by one.
            </h2>
            <p className="mt-4 mb-6 text-white/75">
              A name or a short line, engraved on its own piece, so no two are
              the same.
            </p>
            <EngravePreview />
          </div>
        </div>
      </section>

      {/* Gifts */}
      <section className="bg-paper">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-10 py-20 md:grid-cols-[2fr_3fr]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Made for giving.
            </h2>
            <p className="mt-4 text-muted">
              Pourik pieces, boxed in tissue and ribbon, with a name on each if
              you like.
            </p>
            <a
              href="#notify"
              className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-ink/85"
            >
              Tell me when gifts open
            </a>
          </div>
          <Image
            src="/media/gifts.jpg"
            alt="An open Pourik gift box holding a cream tumbler, a rose gold bottle and a candle"
            width={1100}
            height={640}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      {/* Name story */}
      <section id="story" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20">
        <Eyebrow>Our name</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          The overflow of wealth
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-paper p-6">
            <div className="font-display text-2xl font-semibold text-brand">Pour</div>
            <p className="mt-2 text-sm text-muted">
              From the Sanskrit <em>pūr</em> (पूर्): to fill completely, to
              overflow. Abundance, poured where it counts.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-6">
            <div className="font-display text-2xl font-semibold text-accent">Ik</div>
            <p className="mt-2 text-sm text-muted">
              <em>Ik</em> (ਇੱਕ), one: the first unit of value. In Mayan,{" "}
              <em>Ik&apos;</em> is breath, the flow of life.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-6">
            <div className="font-display text-2xl font-semibold text-brand">Pourik</div>
            <p className="mt-2 text-sm text-muted">
              The overflow of wealth. Take one unit of value and fill it until
              it overflows.
            </p>
          </div>
        </div>
      </section>

      {/* Launch list */}
      <section id="notify" className="scroll-mt-20 bg-ink text-white">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-8 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Be first when the store opens.
            </h2>
            <p className="mt-3 text-white/75">
              One email when Pourik goes on sale. Nothing else.
            </p>
          </div>
          <NotifyForm />
        </div>
      </section>
    </>
  );
}
