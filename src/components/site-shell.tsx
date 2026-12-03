"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { navigation, socialLinks } from "@/lib/site-data";
import schoolLogo from "@/assets/school-logo.png";

function Crest({ small = false }: { small?: boolean }) {
  return (
    <span className={`crest ${small ? "crest-small" : ""}`} aria-hidden="true">
      <Image src={schoolLogo} alt="" width={48} height={48} priority={!small} />
    </span>
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="Hun Sen Phnom Kravanh High School home">
      <Crest small={footer} />
      <span className="brand-copy">
        <strong>HUN SEN PHNOM KRAVANH</strong>
        <span>HIGH SCHOOL</span>
      </span>
    </Link>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "Facebook") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.018 10.125 11.879v-8.4H7.078v-3.479h3.047V9.424c0-3.016 1.792-4.688 4.533-4.688 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.957.929-1.957 1.882v2.26h3.328l-.532 3.479h-2.796v8.4C19.612 23.091 24 18.092 24 12.073Z" />
      </svg>
    );
  }

  if (platform === "TikTok") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.254V2h-3.28v13.67a2.896 2.896 0 0 1-2.888 2.875 2.896 2.896 0 0 1-2.888-2.875 2.896 2.896 0 0 1 2.888-2.875c.3 0 .594.046.87.131V9.58a6.48 6.48 0 0 0-.87-.06A6.17 6.17 0 0 0 3.48 15.67a6.17 6.17 0 0 0 6.171 6.149 6.17 6.17 0 0 0 6.171-6.149V8.69a8.01 8.01 0 0 0 4.68 1.5V6.93a4.86 4.86 0 0 1-.913-.244Z" />
      </svg>
    );
  }

  return null;
}

function SocialIconList({ className }: { className: string }) {
  return (
    <div className={className}>
      {socialLinks.map((social) => (
        social.href ? (
          <a className="social-icon-link" href={social.href} key={social.label} target="_blank" rel="noreferrer" aria-label={`Visit our ${social.label} page`}>
            <SocialIcon platform={social.label} />
          </a>
        ) : (
          <span className="social-icon-link social-icon-link-pending" key={social.label} role="img" aria-label={`${social.label} link to be added`}>
            <SocialIcon platform={social.label} />
          </span>
        )
      ))}
    </div>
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
          <div className="topbar-actions">
            <SocialIconList className="topbar-social-links" />
            <Link className="topbar-cta" href="/contact">VISIT OUR SCHOOL <span aria-hidden="true">↗</span></Link>
          </div>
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
            <Link href="/donate" className="button button-donate nav-admission" onClick={() => setOpenPanel({ path: pathname, type: null })}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" /></svg>
              <span>Donate</span>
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
          <div className="footer-social">
            <h3>Follow us</h3>
            <SocialIconList className="footer-social-links" />
          </div>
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
          <span>© 2026 Hun Sen Phnom Kravanh High School</span>
          <span>Learning with purpose. Growing together.</span>
        </div>
      </div>
    </footer>
  );
}
