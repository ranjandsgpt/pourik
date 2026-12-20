import Link from "next/link";

export function Eyebrow({
  children,
  tone = "brand",
}: {
  children: React.ReactNode;
  tone?: "brand" | "accent";
}) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-widest ${
        tone === "brand" ? "text-brand" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}

export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark"
    >
      {children}
    </Link>
  );
}

export function GhostButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </Link>
  );
}

export function UpcomingCard({
  title,
  copy,
}: {
  title: string;
  copy: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-6">
      <span className="inline-block rounded-full bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
        Upcoming
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-muted">
        {title}
      </h3>
      <p className="mt-2 text-sm text-muted">{copy}</p>
    </div>
  );
}
