import type { Metadata } from "next";
import Film from "@/components/Film";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// For now pourik.com is just the Yevorika x Pourik film (Ranjan, 21 Dec 2026).
export default function Home() {
  return (
    <section className="bg-ink text-white">
      <div className="container-px mx-auto max-w-6xl py-12 md:py-16">
        <h1 className="sr-only">Pourik: a demonstration brand by Yevorika</h1>
        <Film />
      </div>
    </section>
  );
}
