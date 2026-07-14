"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { cases, type CaseStudy } from "../data/cases";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const filters = ["All", "Foundations", "Developing", "Advanced"];

export default function Home() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleCases = useMemo(
    () => cases.filter((item) => filter === "All" || item.difficulty === filter),
    [filter],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="The Practice Commons, home">
          <span className="wordmark-mark" aria-hidden="true">✦</span>
          <span>The Practice Commons</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
          <a href="#commons" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contribute" onClick={() => setMenuOpen(false)}>Contribute</a>
        </nav>
        <button
          className="menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Stories for learning · Questions for practice</p>
          <h1>Every situation holds more than one story.</h1>
          <p className="hero-intro">
            A community-built collection of teaching stories for exploring social work in all the complexity of real life.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#commons">Enter the commons <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#contribute">Share a story for learning</a>
          </div>
        </div>
        <aside className="hero-note" aria-label="An invitation to visitors">
          <span className="tape" aria-hidden="true" />
          <p>Come with curiosity.</p>
          <p>Leave room for what you do not yet know.</p>
          <span className="note-signature">— an invitation to the commons</span>
        </aside>
        <div className="hero-path" aria-hidden="true" />
      </section>

      <section className="commons-section" id="commons">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore the commons</p>
            <h2>Begin with a human moment.</h2>
          </div>
          <p>Select a place to enter a teaching story. There may be many thoughtful ways forward—and more still to notice.</p>
        </div>

        <div className="landscape" aria-label="An illustrated community map with six teaching stories">
          <div className="sun" aria-hidden="true" />
          <div className="cloud cloud-one" aria-hidden="true" />
          <div className="cloud cloud-two" aria-hidden="true" />
          <div className="hill hill-back" aria-hidden="true" />
          <div className="hill hill-front" aria-hidden="true" />
          <div className="waterline" aria-hidden="true" />
          <div className="map-path path-one" aria-hidden="true" />
          <div className="map-path path-two" aria-hidden="true" />

          <div className="hillside-community" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
          <div className="gathering-place" aria-hidden="true"><span className="gathering-roof" /><span className="gathering-room" /><span className="fire-circle" /></div>
          <div className="market-place" aria-hidden="true"><span className="market-canopy" /><span className="market-table" /><i /><i /><i /></div>
          <div className="coast-community" aria-hidden="true"><span /><span /><span className="memory-wall" /></div>
          <div className="garden" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="bus-stop" aria-hidden="true"><span className="bus-sign">BUS</span><span className="bench" /></div>

          {cases.map((item) => (
            <button
              key={item.id}
              className={`case-pin ${item.position}`}
              onClick={() => setSelected(item)}
              aria-label={`Open teaching story: ${item.title}`}
            >
              <span className="pin-number">{item.number}</span>
              <span className="pin-title">{item.title}</span>
            </button>
          ))}
          <p className="map-caption">Many places. Partial stories. No simple answers.</p>
        </div>

        <div className="case-browser">
          <div className="browser-topline">
            <div>
              <p className="eyebrow">Accessible case browser</p>
              <h3>Browse every teaching story</h3>
            </div>
            <div className="filters" aria-label="Filter stories by learning level">
              {filters.map((item) => (
                <button key={item} className={filter === item ? "filter-active" : ""} onClick={() => setFilter(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="case-grid">
            {visibleCases.map((item) => (
              <article className="case-card" key={item.id}>
                <div className="card-meta"><span>{item.number}</span><span>{item.difficulty}</span></div>
                <h4>{item.title}</h4>
                <p>{item.moment}</p>
                <div className="tag-list">{item.themes.map((theme) => <span key={theme}>{theme}</span>)}</div>
                <button onClick={() => setSelected(item)}>Enter this story <span aria-hidden="true">↗</span></button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-statement">
          <p className="eyebrow">Why a commons?</p>
          <h2>Practice begins by noticing context—not by finding the fastest answer.</h2>
        </div>
        <figure className="gaudi-note">
          <div className="gaudi-image-wrap">
            <Image
              src={`${basePath}/gaudi-commons.png`}
              alt="An original painted homage to Gaudí, with an organic façade and curved mosaic gathering bench in a garden"
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>
          <figcaption>
            <span className="eyebrow">A small architectural footnote</span>
            <h3>Make room for forms that refuse the box.</h3>
            <p>A quiet nod to Gaudí—especially Casa Batlló and Park Güell—and to the idea that shared spaces can be imaginative, organic, and made for encounter.</p>
          </figcaption>
        </figure>
        <div className="principles">
          <article><span>01</span><h3>Human before category</h3><p>Stories begin with people, relationships, and everyday moments—not diagnoses or administrative labels.</p></article>
          <article><span>02</span><h3>Complexity is the material</h3><p>Each case holds uncertainty, power, culture, systems, strengths, tensions, and information that remains unknown.</p></article>
          <article><span>03</span><h3>Knowledge is shared</h3><p>Teaching stories can be shaped by people with lived experience, community members, practitioners, students, and educators.</p></article>
        </div>
      </section>

      <section className="contribute-section" id="contribute">
        <div className="contribute-copy">
          <p className="eyebrow">Help the commons grow</p>
          <h2>Share an experience that could change how someone learns to practice.</h2>
          <p>
            Contributions may be fictional, composite, or adapted from experience. Every submission is privately reviewed, de-identified, and shaped with care before it can become a teaching story.
          </p>
          <a className="button button-light" href="mailto:?subject=The%20Practice%20Commons%20contribution%20form">Request the contribution form <span aria-hidden="true">↗</span></a>
          <p className="form-note">A secure contribution form will replace this prototype link before launch.</p>
        </div>
        <div className="contribute-steps" aria-label="How contributions become teaching stories">
          <div><span>1</span><p><strong>You share</strong><br />A moment, perspective, or composite situation.</p></div>
          <div><span>2</span><p><strong>We review together</strong><br />Privacy, consent, context, and learning value come first.</p></div>
          <div><span>3</span><p><strong>The commons grows</strong><br />An approved contribution becomes a layered teaching story.</p></div>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <div><span className="wordmark-mark" aria-hidden="true">✦</span><strong>The Practice Commons</strong></div>
          <span className="footer-credit">Created by MAPS Lab and Dr. Sandy Rao.</span>
        </div>
        <p>A shared place for stories, questions, and learning from the complexity of real life.</p>
        <a href="#top">Back to the beginning ↑</a>
      </footer>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <article className="story-modal" role="dialog" aria-modal="true" aria-labelledby="story-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close teaching story">×</button>
            <div className="story-header">
              <p className="eyebrow">Teaching story {selected.number} · {selected.setting}</p>
              <h2 id="story-title">{selected.title}</h2>
              <p className="story-moment">{selected.moment}</p>
              <div className="tag-list">{selected.themes.map((theme) => <span key={theme}>{theme}</span>)}</div>
            </div>
            <div className="story-content">
              <section><span className="section-number">01</span><div><h3>Who is here</h3><p>{selected.people}</p></div></section>
              <section><span className="section-number">02</span><div><h3>What surrounds them</h3><p>{selected.context}</p></div></section>
              <section><span className="section-number">03</span><div><h3>What is known—and not known</h3><p>{selected.known}</p></div></section>
              <section className="tension-section"><span className="section-number">04</span><div><h3>A point of tension</h3><p>{selected.tension}</p></div></section>
              <section className="reflection"><span className="section-number">05</span><div><h3>Pause and reflect</h3><ol>{selected.questions.map((question) => <li key={question}>{question}</li>)}</ol></div></section>
            </div>
            <div className="story-footer"><p>This teaching story is fictional and created for the prototype.</p><button onClick={() => setSelected(null)}>Return to the commons</button></div>
          </article>
        </div>
      )}
    </main>
  );
}
