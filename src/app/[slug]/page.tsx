import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { GalleryGrid } from "@/components/gallery-grid";
import { StaffDirectory } from "@/components/staff-directory";
import { achievementItems, events, facilities, milestones, newsItems, pages, photos, programs, staffMembers } from "@/lib/site-data";
import galleryFooterImage from "@/assets/gallery/after-gallery.png";
import schoolPrincipalImage from "@/assets/staffs/school-principle.png";

type PageSlug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in pages)) return {};
  const page = pages[slug as PageSlug];
  return { title: page.eyebrow, description: page.description };
}

function ImageBanner({ image, title }: { image: string; title: string }) {
  return <div className="inner-hero-image"><Image src={image} alt={title} fill sizes="(max-width: 760px) 100vw, 40vw" unoptimized priority /></div>;
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in pages)) notFound();
  const page = pages[slug as PageSlug];
  const isContact = slug === "contact";
  const isNews = slug === "news";
  const isEvents = slug === "events";
  const isGallery = slug === "gallery";
  const isAcademics = slug === "academics";
  const isAbout = slug === "about";
  const isTeachers = slug === "teachers";
  const isAchievements = slug === "achievements";

  return (
    <main className="inner-page">
      <div className="container inner-hero">
        <div className="inner-hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" />{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <Link href={isContact ? "#contact-form" : "/contact"} className="button button-green">
            {isContact ? "Send us a message" : "Talk with our school"} <span className="arrow arrow-light" aria-hidden="true">↗</span>
          </Link>
        </div>
        <ImageBanner image={page.image} title={page.eyebrow} />
      </div>

      <div className="container inner-body">
        {!isGallery && (
          <section className="inner-intro">
            <div className="inner-intro-heading"><p className="eyebrow">Hun Sen Phnom Kravanh High School</p><h2>{page.introTitle}</h2></div>
            <p>{page.intro}</p>
          </section>
        )}

        {page.highlights.length > 0 && (
          <section className="values-grid" aria-label="Our approach">
            {page.highlights.map(([title, description], index) => (
              <article className="value-card" key={title}>
                <span className="value-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </section>
        )}

        {isAcademics && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">Our approach to learning</p><h2>Build knowledge. Find your way.</h2></div></div>
            <div className="program-grid inner-program-grid">
              {programs.map((program, index) => <article className="program-card" key={program.title}><span className={`program-mark mark-${index}`} aria-hidden="true">{["▤", "✳", "⌘", "✧"][index]}</span><h3>{program.title}</h3><p>{program.description}</p></article>)}
            </div>
            <div className="facility-grid inner-facility-grid">
              {facilities.map((facility) => <article className="facility-card" key={facility.title}><div className="facility-photo"><Image src={facility.image} alt={facility.title} width={1000} height={700} unoptimized /></div><div className="facility-text"><span className="eyebrow">{facility.tag}</span><h3>{facility.title}</h3><p>{facility.description}</p></div></article>)}
            </div>
          </section>
        )}

        {isAbout && (
          <>
            <section className="school-story">
              <div className="school-story-image"><Image src={photos.activity} alt="Students sharing a moment at school" width={1000} height={700} unoptimized /></div>
              <div><p className="eyebrow">Our story</p><h2>Growing with Phnom Kravanh.</h2><p>Our school’s story is part of the wider story of the Phnom Kravanh community. Through changing times, generations of students and educators have shared the same hope: that every young person can learn, find their voice, and build a brighter future. We carry that commitment forward each day.</p><Link className="text-button" href="/contact">Meet our school community <span>→</span></Link></div>
            </section>

            <section className="milestones-section" aria-labelledby="milestones-title">
              <div className="section-heading milestones-heading">
                <div><p className="eyebrow">Our journey</p><h2 id="milestones-title">Key milestones</h2></div>
                <span className="milestones-range">2002 — Today</span>
              </div>
              <div className="milestones-timeline">
                {milestones.map((milestone, index) => (
                  <article className="milestone" key={milestone.year}>
                    <div className="milestone-marker" aria-hidden="true">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <time>{milestone.year}</time>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="staff-section" aria-labelledby="staff-title">
              <div className="section-heading staff-heading">
                <div><p className="eyebrow">Meet our team</p><h2 id="staff-title">Our Staff</h2></div>
                <Link href="/teachers" className="heading-action">Meet the team <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="principal-row">
                <article className="staff-card principal-card">
                  <div className="staff-avatar principal-avatar">
                    <Image src={schoolPrincipalImage} alt={staffMembers[0].name} width={100} height={100} unoptimized priority />
                  </div>
                  <div>
                    <p className="staff-label">School Principal</p>
                    <h3>{staffMembers[0].name}</h3>
                    <p>{staffMembers[0].role}</p>
                  </div>
                </article>
              </div>
              <StaffDirectory />
            </section>
          </>
        )}

        {isTeachers && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">The people who make school</p><h2>Many hands, one community.</h2></div></div>
            <p className="team-intro">Every student’s school experience is shaped by a team. These are some of the roles working together to support learning and wellbeing.</p>
            <div className="team-grid">
              {[
                ["School leadership", "Helping set a clear direction and making sure every student has the support to learn."],
                ["Khmer language educators", "Strengthening reading, writing, and a lasting connection to language and culture."],
                ["Mathematics & science educators", "Encouraging students to investigate, reason carefully, and learn by doing."],
                ["Student support & administration", "Keeping school life organised and helping families stay connected."],
              ].map(([title, description], index) => <article className="team-card" key={title}><span className="team-avatar" aria-hidden="true">{["✳", "ក", "⌘", "♡"][index]}</span><p className="eyebrow">Hun Sen Phnom Kravanh High School</p><h3>{title}</h3><p>{description}</p></article>)}
            </div>
            <p className="content-note">Staff names and portraits can be added with the school’s approval and each person’s permission.</p>
          </section>
        )}

        {isAchievements && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">Moments to celebrate</p><h2>Progress, teamwork, and school spirit.</h2></div></div>
            <div className="story-grid">
              {achievementItems.map((item) => (
                <article className="story-card" key={item.title}>
                  <Image src={item.image} alt={item.title} width={900} height={600} unoptimized />
                  <div className="story-copy">
                    <p className="eyebrow">{item.category}</p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {isNews && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">The latest</p><h2>Notes from around school.</h2></div></div>
            <div className="story-grid">
              {newsItems.map((item) => <article className="story-card" key={item.title}><Image src={item.image} alt="" width={900} height={600} unoptimized /><div className="story-copy"><p className="eyebrow">{item.category} <span>·</span> {item.date}</p><h3>{item.title}</h3><p>{item.description}</p><Link className="text-button" href="/contact">Ask us about this <span>→</span></Link></div></article>)}
            </div>
            <p className="content-note">School updates shown here are sample content and can be replaced with current announcements.</p>
          </section>
        )}

        {isEvents && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">Dates to remember</p><h2>Make room for good things.</h2></div></div>
            <div className="events-page-list">
              {events.map((event) => <article className="event-page-card" key={event.title}><div className="event-date event-date-large"><span>{event.month}</span><strong>{event.day}</strong></div><div><p className="eyebrow">{event.time}</p><h3>{event.title}</h3><p>{event.description}</p></div><Link href="/contact" className="text-button">Ask a question <span>→</span></Link></article>)}
            </div>
            <p className="content-note">Event dates are illustrative. Please contact the school to confirm the current calendar.</p>
          </section>
        )}

        {isGallery && (
          <section className="inner-feature-section">
            <div className="section-heading"><div><p className="eyebrow">A window into school life</p><h2>Moments worth remembering.</h2></div><span className="gallery-hint">Select a photo to take a closer look ↗</span></div>
            <GalleryGrid />
          </section>
        )}

        {isContact && (
          <section className="contact-layout" id="contact-form">
            <div className="contact-details">
              <p className="eyebrow">Get in touch</p><h2>We’re here to help.</h2>
              <p>Reach out to ask about the school, enrolment, or anything else on your mind.</p>
              <div className="contact-detail"><span className="contact-detail-icon">⌖</span><span><strong>Visit us</strong><span>Phnom Kravanh District<br />Pursat Province, Cambodia</span></span></div>
              <div className="contact-detail"><span className="contact-detail-icon">↗</span><span><strong>Call the school</strong><a href="tel:+85512345678">+855 12 345 678</a></span></div>
              <div className="contact-detail"><span className="contact-detail-icon">✉</span><span><strong>Write to us</strong><a href="mailto:info@phnomkravanhschool.edu.kh">info@phnomkravanhschool.edu.kh</a></span></div>
              <p className="content-note">Contact details shown are placeholders; please verify them before publishing.</p>
            </div>
            <div className="contact-form-card"><h3>Send a message</h3><p>We’ll help get your question to the right person.</p><ContactForm /></div>
          </section>
        )}

        {isGallery && <div className="gallery-aside" aria-hidden="true"><Image src={galleryFooterImage} alt="" /><span>Phnom Kravanh · Growing together</span></div>}
        {!isContact && <section className="inner-cta"><div><p className="eyebrow">Come be part of it</p><h2>There’s a place for you here.</h2></div><Link href="/contact" className="button button-gold">Get in touch <span aria-hidden="true">↗</span></Link></section>}
      </div>
    </main>
  );
}
