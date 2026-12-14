"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="topbar">
      <Link href="/#home" className="wordmark brand-lockup">
        <span className="brand-icon">♬</span>
        <span>
          <b>MICHAEL OLA</b>
          <small>OLA THE SAXOPHONIST</small>
        </span>
      </Link>
      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <Link href="/#offers" onClick={() => setMenuOpen(false)}>
          What we offer
        </Link>
        <Link href="/#social" onClick={() => setMenuOpen(false)}>
          Connect
        </Link>
        <Link href="/#availability" onClick={() => setMenuOpen(false)}>
          Availability
        </Link>
        <Link
          className="nav-cta"
          href="/book"
          onClick={() => setMenuOpen(false)}
        >
          Book a Gig <ArrowRight size={14} />
        </Link>
      </nav>
    </header>
  );
}
