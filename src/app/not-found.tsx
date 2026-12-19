import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="v4-container py-16 md:py-24">
      <div className="max-w-3xl">
        <div className="v4-type mb-2">Error 404</div>
        <h1 className="v4-h1 mb-4">Page not found.</h1>
        <p className="v4-copy v4-hero-copy mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="v4-link v4-primary">
          Back to Home <ArrowRight className="v4-link-icon" aria-hidden="true" focusable="false" />
        </Link>
      </div>
    </div>
  );
}
