"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  ["/services", "Services"],
  ["/work", "Work"],
  ["/process", "Process"],
  ["/about", "About"],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="lx-header">
      <Link className="lx-brand" href="/" aria-label="Laprocox home" onClick={() => setOpen(false)}>
        <Logo height={28.9} width={151.7} />
      </Link>
      <nav className="lx-nav" aria-label="Main">
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={current(href) ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="lx-menu"
        aria-expanded={open}
        aria-controls="lx-mobile-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <svg
          className="lx-icon"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M3 6H17M3 14H11" />
        </svg>
        <span>Menu</span>
      </button>
      <Link className="lx-btn " href="/contact">
        Start a project
        <svg
          className="lx-icon"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
        </svg>
      </Link>
      {open && (
        <nav id="lx-mobile-nav" className="lx-mobile-nav" aria-label="Mobile">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
