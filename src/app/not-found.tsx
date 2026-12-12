import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-28 md:py-36 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto space-y-10">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Error 404
        </span>

        <h1 className="font-serif text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter">
          Page not<br />
          <i className="font-light italic">found.</i>
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-xl leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-block bg-foreground text-background px-10 py-5 rounded-md font-mono text-xs font-medium uppercase tracking-[0.2em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/20"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
