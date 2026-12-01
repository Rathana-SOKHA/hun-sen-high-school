"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { navigation } from "@/lib/site-data";

function Crest({ small = false }: { small?: boolean }) {
  return (
    <span className={`crest ${small ? "crest-small" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 42 48" fill="none">
        <path d="M5 5h32v22c0 8-7 13-16 17C12 40 5 35 5 27V5Z" fill="#0b4538" stroke="#d7ad52" strokeWidth="2" />
        <path d="M10 10h22v16c0 6-5 10-11 13-6-3-11-7-11-13V10Z" fill="#f7f4ec" />
        <path d="M12 27h18M15 22l6-9 6 9M21 13v14" stroke="#0b4538" strokeWidth="1.8" />
        <circle cx="21" cy="31" r="2" fill="#c69a43" />
      </svg>
    </span>
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="Phnom Kravanh High School home">
      <Crest small={footer} />
      <span className="brand-copy">
        <strong>PHNOM KRAVANH</strong>
        <span>HIGH SCHOOL</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openPanel, setOpenPanel] = useState<{ path: string; type: "menu" | "search" | null }>({ path: pathname, type: null });
  const menuOpen = openPanel.path === pathname && openPanel.type === "menu";
  const searchOpen = openPanel.path === pathname && openPanel.type === "search";
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return navigation.slice(1, 5);
    return navigation.filter((item) => item.label.toLowerCase().includes(term));
  }, [query]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results[0]) {
      window.location.href = results[0].href;
      setOpenPanel({ path: pathname, type: null });
    }
  }

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact">
            <a href="tel:+85512345678"><span aria-hidden="true">↗</span> +855 12 345 678</a>
            <a href="mailto:info@phnomkravanhschool.edu.kh"><span aria-hidden="true">✉</span> info@phnomkravanhschool.edu.kh</a>
            <span className="topbar-location"><span aria-hidden="true">⌖</span> Phnom Kravanh, Pursat Province</span>
          </div>
          <Link className="topbar-cta" href="/contact">VISIT OUR SCHOOL <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="nav-wrap">
        <div className="container nav-inner">
          <Brand />
          <button
            className="mobile-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setOpenPanel({ path: pathname, type: menuOpen ? null : "menu" })}
          >
            <span /><span /><span />
          </button>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "nav-link active" : "nav-link"}
                onClick={() => setOpenPanel({ path: pathname, type: null })}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="button button-green nav-admission" onClick={() => setOpenPanel({ path: pathname, type: null })}>
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
          </nav>
          <button
            className="search-trigger"
            aria-label="Open site search"
            aria-expanded={searchOpen}
            onClick={() => setOpenPanel({ path: pathname, type: searchOpen ? null : "search" })}
            type="button"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          </button>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <div className="container search-panel-inner">
              <form className="search-form" onSubmit={submitSearch} role="search">
                <label htmlFor="site-search">What are you looking for?</label>
                <div className="search-input-wrap">
                  <input id="site-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages..." />
                  <button className="button button-green" type="submit">Search <span aria-hidden="true">→</span></button>
                </div>
              </form>
              <div className="search-results" aria-live="polite">
                {results.length ? results.map((item) =>                 <Link key={item.href} href={item.href} onClick={() => setOpenPanel({ path: pathname, type: null })}>{item.label} <span>→</span></Link>) : <p>No pages found. Try “news” or “contact”.</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand footer />
          <p>Growing thoughtful learners and good neighbours in the heart of Phnom Kravanh.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          {navigation.slice(1, 5).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
        <div className="footer-column">
          <h3>School life</h3>
          {navigation.slice(5).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/academics">Learning resources</Link>
        </div>
        <div className="footer-column footer-contact">
          <h3>Find us</h3>
          <p>Phnom Kravanh District<br />Pursat Province, Cambodia</p>
          <a href="tel:+85512345678">+855 12 345 678</a>
          <a href="mailto:info@phnomkravanhschool.edu.kh">Email the school</a>
        </div>
        <div className="footer-newsletter">
          <h3>A note from school</h3>
          <p>Occasional news and updates for our school community.</p>
          {subscribed ? <p className="subscribe-success" role="status">Thank you. You’re on the list.</p> : (
            <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input id="newsletter-email" type="email" placeholder="Your email address" required />
              <button type="submit" aria-label="Subscribe to school updates">→</button>
            </form>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 Phnom Kravanh High School</span>
          <span>Learning with purpose. Growing together.</span>
        </div>
      </div>
    </footer>
  );
}
