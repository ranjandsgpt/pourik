import Link from "next/link";
import Logomark from "./Logomark";
import { brandThemeDisclaimer, site } from "@/lib/site";

const links = [
  ["/#make", "What we make"],
  ["/brands", "Our Brands"],
  ["/about", "About"],
  ["https://yevorika.com/contact", "Contact"],
  ["https://yevorika.com/legal#privacy", "Privacy Policy"],
  ["https://yevorika.com/legal#terms", "Terms of Use"],
  ["https://yevorika.com/legal#disclaimer", "Disclaimer"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line/80">
      <div className="container-px mx-auto max-w-6xl py-12">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <Logomark size={28} />
              <span className="font-display text-lg font-semibold">POURIK</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Custom tumblers, bottles and home decor, personalised one by one.
            </p>
            <a href={`mailto:${site.email}`} className="mt-4 inline-block text-sm font-medium hover:text-brand">
              {site.email}
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-muted">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-brand">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 max-w-3xl rounded-xl border border-line bg-paper px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-foreground">Disclaimer:</span> {brandThemeDisclaimer}
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line/80 pt-6 text-xs text-muted">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>
            Marketplace growth by{" "}
            <a href="https://yevorika.com" className="font-medium text-foreground hover:text-brand">
              Yevorika
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
