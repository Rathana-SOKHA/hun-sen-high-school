import Link from "next/link";
import Image from "next/image";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { annualAcademicStatistics, facilities, events, newsItems, photos, programs } from "@/lib/site-data";

function Arrow({ light = false }: { light?: boolean }) {
  return <span className={light ? "arrow arrow-light" : "arrow"} aria-hidden="true">↗</span>;
}

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: { label: string; href: string } }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {action && <Link className="text-button heading-action" href={action.href}>{action.label} <Arrow /></Link>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <HeroSlideshow />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="hero-kicker"><span /> Hun Sen Phnom Kravanh High School · Pursat, Cambodia</p>
          <h1>Welcome to the Official Website<br />of Hun Sen Phnom Kravanh<br />High School</h1>
          <p className="hero-description">A place to learn with purpose, discover your strengths, and grow into the person you hope to be.</p>
          <div className="hero-actions">
            <Link href="/about" className="button button-gold">Discover our school <Arrow /></Link>
            <Link href="/contact" className="button button-outline-light">Come say hello <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note"><span className="hero-note-line" /> A close-knit school community in the heart of Pursat Province</div>
        </div>
      </section>

      <section className="feature-strip container" aria-label="What makes our school special">
        <div className="feature-item"><span className="feature-icon">⌂</span><div><strong>Learning that matters</strong><span>Strong foundations for life</span></div></div>
        <div className="feature-item"><span className="feature-icon">♡</span><div><strong>A caring community</strong><span>Every student is known</span></div></div>
        <div className="feature-item"><span className="feature-icon">✳</span><div><strong>Room to discover</strong><span>Curiosity beyond the page</span></div></div>
        <div className="feature-item"><span className="feature-icon">⌁</span><div><strong>Growing together</strong><span>Families and school in step</span></div></div>
      </section>

      <div className="container home-content">
        <section className="welcome-section">
          <div className="welcome-image image-frame">
            <Image src={photos.students} alt="Students learning and sharing ideas together" width={1200} height={800} unoptimized />
            <span className="image-caption">A community where every learner belongs</span>
          </div>
          <div className="welcome-copy">
            <p className="eyebrow">Welcome to Phnom Kravanh</p>
            <h2>A good education starts with belonging.</h2>
            <p>At Hun Sen Phnom Kravanh High School, we believe young people do their best when they feel supported, challenged, and part of something bigger. We bring that belief to life in our classrooms and throughout our community.</p>
            <div className="school-stats">
              <div><strong>01</strong><span>Close-knit<br />community</span></div>
              <div><strong>Khmer</strong><span>Rooted in local<br />culture</span></div>
              <div><strong>Every day</strong><span>A chance to<br />grow</span></div>
            </div>
            <Link href="/about" className="button button-green">More about our school <Arrow light /></Link>
          </div>
        </section>

        <section className="annual-statistics" aria-labelledby="annual-statistics-title">
          <div className="annual-statistics-heading">
            <div>
              <p className="eyebrow">Academic year {annualAcademicStatistics.academicYear}</p>
              <h2 id="annual-statistics-title">Annual Academic Statistics</h2>
              <p className="statistics-note">Illustrative example figures only; replace with verified school data.</p>
            </div>
          </div>
          <div className="academic-stat-grid">
            {annualAcademicStatistics.indicators.map((statistic, index) => (
              <article className="academic-stat-card" key={statistic.label}>
                <span className="academic-stat-index">0{index + 1}</span>
                <strong>{statistic.value}</strong>
                <span>{statistic.label}</span>
              </article>
            ))}
          </div>
          <div className="gender-statistics">
            <div className="gender-statistics-heading">
              <p className="eyebrow">Student population</p>
              <h3>Students by Gender</h3>
            </div>
            <div className="gender-stat-grid">
              {annualAcademicStatistics.studentsByGender.map((statistic, index) => (
                <article className="gender-stat-card" key={statistic.label}>
                  <span className={`gender-stat-indicator gender-stat-indicator-${index + 1}`} aria-hidden="true" />
                  <span>{statistic.label}</span>
                  <strong>{statistic.value}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="academics-section" id="academics">
          <SectionHeading eyebrow="Learning at PKHS" title="Curious minds. Strong foundations." action={{ label: "Explore academics", href: "/academics" }} />
          <div className="program-layout">
            <div className="program-grid">
              {programs.map((program, index) => (
                <Link href="/academics" className="program-card" key={program.title}>
                  <span className={`program-mark mark-${index}`} aria-hidden="true">{["▤", "✳", "⌘", "✧"][index]}</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <span className="card-link">Discover more <Arrow /></span>
                </Link>
              ))}
            </div>
            <div className="program-aside">
              <Image src={photos.reading} alt="A student enjoying a moment of discovery" width={900} height={1200} unoptimized />
              <div className="aside-label"><strong>Every day,</strong><span>a little more possible.</span></div>
            </div>
          </div>
        </section>

        <section className="facilities-section">
          <SectionHeading eyebrow="Our campus" title="Spaces made for possibility." action={{ label: "See school life", href: "/gallery" }} />
          <div className="facility-grid">
            {facilities.map((facility, index) => (
              <Link href="/gallery" className="facility-card" key={facility.title}>
                <div className="facility-photo"><Image src={facility.image} alt={facility.title} width={1000} height={700} unoptimized /><span className="facility-number">0{index + 1}</span></div>
                <div className="facility-text"><span className="eyebrow">{facility.tag}</span><h3>{facility.title}</h3><p>{facility.description}</p><span className="card-link">Take a look <Arrow /></span></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="life-section">
          <SectionHeading eyebrow="More than lessons" title="A school day, full of life." action={{ label: "View the gallery", href: "/gallery" }} />
          <div className="life-strip">
            {[photos.sports, photos.reading, photos.activity, photos.students, photos.science].map((image, index) => (
              <Link className="life-photo" href="/gallery" key={image}><Image src={image} alt={["Movement and teamwork", "A moment with a book", "Learning with friends", "Growing together", "Hands-on discovery"][index]} width={700} height={500} unoptimized /><span>{["Move", "Imagine", "Connect", "Belong", "Discover"][index]}</span></Link>
            ))}
          </div>
        </section>

        <section className="updates-section">
          <div className="updates-column">
            <SectionHeading eyebrow="From around school" title="A few recent stories." action={{ label: "All school news", href: "/news" }} />
            <div className="news-list">
              {newsItems.slice(0, 2).map((news) => (
                <Link className="news-row" href="/news" key={news.title}>
                  <Image src={news.image} alt="" width={500} height={350} unoptimized />
                  <span className="news-row-copy"><span className="eyebrow">{news.category} · {news.date}</span><strong>{news.title}</strong><span className="card-link">Read the story <Arrow /></span></span>
                </Link>
              ))}
            </div>
          </div>
          <div className="events-column">
            <SectionHeading eyebrow="Coming together" title="Coming up." action={{ label: "All events", href: "/events" }} />
            <div className="event-list">
              {events.slice(0, 2).map((event) => (
                <Link href="/events" className="event-row" key={event.title}>
                  <span className="event-date"><span>{event.month}</span><strong>{event.day}</strong></span>
                  <span><strong>{event.title}</strong><small>{event.time}</small></span><Arrow />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="admissions-banner">
          <div className="admissions-seal" aria-hidden="true">✳</div>
          <div><span className="eyebrow">A new chapter begins here</span><h2>Find your place at PKHS.</h2></div>
          <p>We’d be delighted to tell you more about our school and the next steps.</p>
          <Link href="/contact" className="button button-gold">Talk to our school <Arrow /></Link>
        </section>
      </div>
    </main>
  );
}
