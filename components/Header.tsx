import Link from "next/link";
import Logomark from "./Logomark";
import { site } from "@/lib/site";

// For now the site is one page (the film), so the header is the logo and the contact email.
export default function Header() {
  return (
    <header className="border-b border-line/80 bg-background">
      <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Logomark size={30} />
          <span className="font-display text-xl font-semibold tracking-tight">POURIK</span>
        </Link>
        <a
          href={`mailto:${site.email}`}
          className="text-sm font-medium text-foreground/80 transition-colors hover:text-brand"
        >
          {site.email}
        </a>
      </div>
    </header>
  );
}
