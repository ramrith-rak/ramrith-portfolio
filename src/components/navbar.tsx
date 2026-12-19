"use client";

import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const cleanPath = pathname.replace(/\/$/, "") || "/";

  const homeHref = isHome ? "#top" : "/";
  const workHref = isHome ? "#work" : "/#work";
  const contactHref = isHome ? "#contact" : "/#contact";

  return (
    <nav className="v4-container v4-nav" aria-label="Main Navigation">
      {isHome ? (
        <a className="v4-link v4-logo" href={homeHref} aria-label="Ramrith Rakpoun home">
          RR
        </a>
      ) : (
        <Link className="v4-link v4-logo" href={homeHref} aria-label="Ramrith Rakpoun home">
          RR
        </Link>
      )}
      {isHome ? (
        <a className="v4-link" href={workHref}>
          Work
        </a>
      ) : (
        <Link className="v4-link" href={workHref}>
          Work
        </Link>
      )}
      <Link
        className="v4-link"
        href="/about"
        aria-current={cleanPath === "/about" ? "page" : undefined}
      >
        About
      </Link>
      {isHome ? (
        <a className="v4-link" href={contactHref}>
          Contact <ArrowDownRight className="v4-link-icon" aria-hidden="true" focusable="false" />
        </a>
      ) : (
        <Link className="v4-link" href={contactHref}>
          Contact <ArrowDownRight className="v4-link-icon" aria-hidden="true" focusable="false" />
        </Link>
      )}
    </nav>
  );
}
