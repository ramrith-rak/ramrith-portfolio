"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, asset, isActiveRoute } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, RESUME_PATH } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Manage focus and Escape key when menu opens/closes
  useEffect(() => {
    if (isOpen) {
      // Focus the mobile nav container when menu opens to prevent visual outline on links
      navRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    } else {
      // Return focus to the trigger button when menu closes
      const activeEl = document.activeElement;
      if (activeEl && document.getElementById("mobile-menu")?.contains(activeEl)) {
        triggerRef.current?.focus();
      }
    }
  }, [isOpen]);

  return (
    <header className={cn(
      "fixed top-0 z-[100] w-full transition-colors duration-500",
      isOpen ? "bg-[#FDFCFB] delay-0" : "bg-[#FDFCFB]/80 backdrop-blur-xl delay-500"
    )}>
      
      {/* Mobile Navigation Overlay: Single unified sliding element */}
      <div 
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[90] md:hidden bg-[#FDFCFB] transition-all duration-500 ease-in-out",
          isOpen 
            ? "translate-x-0 opacity-100 pointer-events-auto" 
            : "translate-x-full opacity-0 pointer-events-none"
        )}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <nav 
          ref={navRef}
          tabIndex={-1}
          className="relative flex flex-col items-center justify-center h-full gap-12 p-6 outline-none" 
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-5xl font-serif font-light transition-all hover:text-accent",
                isActiveRoute(pathname, item.path) ? "text-foreground italic" : "text-muted"
              )}
              aria-current={isActiveRoute(pathname, item.path) ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={asset(RESUME_PATH)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="text-5xl font-serif font-light transition-all hover:text-accent text-muted"
          >
            RESUME
          </a>
        </nav>
      </div>

      <div className="container mx-auto flex h-24 items-center justify-between px-6 md:px-12 relative z-[101]">
        <Link 
          href="/" 
          className="font-serif text-3xl font-light tracking-tight text-foreground transition-opacity hover:opacity-70"
          onClick={() => setIsOpen(false)}
          aria-label="Ramrith Rakpoun Home"
        >
          Ramrith R.
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-12" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "inline-flex min-h-6 items-center font-mono text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-accent",
                isActiveRoute(pathname, item.path) ? "text-foreground underline underline-offset-8 decoration-accent" : "text-muted"
              )}
              aria-current={isActiveRoute(pathname, item.path) ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={asset(RESUME_PATH)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center font-mono text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-accent text-muted"
          >
            RESUME
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          ref={triggerRef}
          type="button"
          className="flex md:hidden min-h-11 min-w-11 items-center justify-center p-2 text-foreground transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
