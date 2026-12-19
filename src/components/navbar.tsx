"use client";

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
          Contact <span aria-hidden="true">↘</span>
        </a>
      ) : (
        <Link className="v4-link" href={contactHref}>
          Contact <span aria-hidden="true">↘</span>
        </Link>
      )}
    </nav>
  );
}
