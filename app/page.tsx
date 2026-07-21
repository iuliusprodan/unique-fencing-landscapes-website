import { editLayerContent } from "../editlayer/content";
import { SiteEnhancements } from "@/components/SiteEnhancements";
import { QuoteForm } from "@/components/QuoteForm";

const PHONE = "07743 187856";
const PHONE_TEL = "07743187856";
const GOOGLE_URL = "https://maps.google.com/?cid=3943460851961625417";

// Services derived from the work shown (closed-board and arched-top fencing, timber
// and metal gates, decking, garden rooms / summerhouses, log and bin stores, sleeper
// walls) and the review evidence (whole gardens transformed, gates made and fitted,
// summerhouse built). Single gold dot marker per row.
const services = editLayerContent.collections["col_services_aea0d991"].items.map((item) => ({
  id: item.id,
  "name": item.fields["name"],
  "desc": item.fields["desc"],
}));

// HERO is 01 (finished garden build: timber-clad garden room, stone-faced raised pond,
// paved steps and fencing, well lit, no people, crops cleanly full-bleed). Gallery is
// the remaining finished work. 10 excluded (a raised deck with an unplanted soil bed).
const gallery = editLayerContent.collections["col_gallery_81e5fb49"].items.map((item) => ({
  id: item.id,
  "src": item.fields["src"],
  "cap": item.fields["cap"],
}));

const stats = editLayerContent.collections["col_stats_f56071f0"].items.map((item) => ({
  id: item.id,
  "num": item.fields["num"],
  "label": item.fields["label"],
}));

const districts = editLayerContent.collections["col_districts_06960e68"].items.map((item) => item.fields["value"]);

const marquee = [
  editLayerContent.scalars["31137ad98ea9f249"], editLayerContent.scalars["a72d4c05f903efca"], editLayerContent.scalars["f7fe9a1cba48e80f"], editLayerContent.scalars["1e955de3cb5a7e05"],
  editLayerContent.scalars["546f9980fb11e401"], editLayerContent.scalars["74a5e4f82e621d7f"],
];

const reviews = editLayerContent.collections["col_reviews_83a2699a"].items.map((item) => ({
  id: item.id,
  "text": item.fields["text"],
  "by": item.fields["by"],
}));

const process = editLayerContent.collections["col_process_159c3656"].items.map((item) => ({
  id: item.id,
  "n": item.fields["n"],
  "title": item.fields["title"],
  "body": item.fields["body"],
}));

export default function Page() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="wordmark">Unique Fencing &amp; Landscapes</a>
          <nav className="nav-desktop" aria-label="Primary">
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#reviews">Reviews</a>
            <a className="nav-link" href="#areas">Areas</a>
            <a className="btn btn-primary" href="#quote">Get a quote</a>
          </nav>
          <button className="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-mobile">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* Overlay nav + scrim live OUTSIDE <header> at body level. */}
      <div id="nav-scrim" aria-hidden="true" />
      <nav id="nav-mobile" aria-label="Mobile">
        <button className="nav-close" type="button" aria-label="Close menu"><span aria-hidden="true">&times;</span></button>
        <a href="#work">Work</a>
        <a href="#reviews">Reviews</a>
        <a href="#areas">Areas</a>
        <a href="#quote">Get a quote</a>
      </nav>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-section-id="hero">
          <div className="hero-media">
            <img src={editLayerContent.media["media_app-page-tsx-123-12_2d14928a"].publishedSrc} alt={editLayerContent.media["media_app-page-tsx-123-12_2d14928a"].alt} loading="eager" />
          </div>
          <div className="hero-scrim" />
          <div className="container hero-inner">
            <p className="eyebrow">{editLayerContent.scalars["9684def4c0fa1f8a"]}</p>
            <h1>{editLayerContent.scalars["c4e05025c670d372"]}</h1>
            <p className="hero-sub">
              {editLayerContent.scalars["f90123a400c7b2f9"]}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#quote">{editLayerContent.scalars["34f5b66a155bfb6e"]}</a>
              <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`} style={{ color: "#fff", borderColor: "#fff" }}>Call {PHONE}</a>
            </div>
            <p className="hero-proof"><span className="accent-text">5.0</span> on Google · 55 reviews</p>
          </div>
        </section>

        {/* PROOF MARQUEE */}
        <section className="proof-strip" data-section-id="proof-strip" aria-label="Proof points">
          <div className="marquee" aria-hidden="false">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((item, i) => (
                <span className="marquee-item" key={i}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* THE DIFFERENCE (about) */}
        <section className="section difference" data-section-id="the-difference">
          <div className="container">
            <p className="eyebrow" data-reveal>{editLayerContent.scalars["875b6dcd9d31b617"]}</p>
            <div className="difference-item" data-reveal>
              <h3>{editLayerContent.scalars["b7db2abb8c08f5a2"]}</h3>
              <p>{editLayerContent.scalars["8aee89401ea05d5c"]}</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>Time-served, and quoted in <span className="accent-text">person</span>.</h3>
              <p>{editLayerContent.scalars["c09a7040a4b20a37"]}</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>{editLayerContent.scalars["dff80a53d53398d0"]}</h3>
              <p>{editLayerContent.scalars["7cdd7bc69399999d"]}</p>
            </div>
            <div className="stats-band" data-reveal>
              {stats.map((s) => (
                <div className="stat" key={s.id}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" data-section-id="services">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["44c11e9c811debcb"]}</h2>
            <p className="section-intro" data-reveal>{editLayerContent.scalars["1bba5d0740e1ae97"]}</p>
            <div style={{ marginTop: "1.5rem" }}>
              {services.map((s) => (
                <div className="service-row" key={s.id} data-reveal>
                  <span className="service-dot" aria-hidden="true" />
                  <div>
                    <div className="service-name">{s.name}</div>
                    <p className="service-desc">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section" data-section-id="gallery" id="work">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["a075cb8c9d50109b"]}</h2>
            <p className="section-intro" data-reveal>{editLayerContent.scalars["0a06aa1567428278"]}</p>
            <div className="gallery-masonry" style={{ marginTop: "1.5rem" }}>
              {gallery.map((g) => (
                <figure className="gallery-item" key={g.id}>
                  <img src={g.src} alt={g.cap} loading="lazy" />
                  <figcaption className="gallery-cap">{g.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="section reviews" data-section-id="reviews" id="reviews">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["1fa90f38d80ab86d"]}</h2>
            <p className="review-stat" data-reveal><span>5.0</span> Google rating, 55 reviews</p>
            <div className="review-grid">
              {reviews.map((r) => (
                <blockquote className="review-card" key={r.by + r.text.slice(0, 12)} data-reveal>
                  <p className="review-quote">{`"${r.text}"`}</p>
                  <p className="review-attr">{r.by}</p>
                </blockquote>
              ))}
            </div>
            <a className="reviews-link" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read all reviews on Google</a>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section process" data-section-id="process">
          <div className="container">
            <p className="eyebrow" data-reveal>{editLayerContent.scalars["99e1fad92693baa5"]}</p>
            <div className="process-grid">
              {process.map((p) => (
                <div className="process-step" key={p.id} data-reveal>
                  <div className="process-num">{p.n}</div>
                  <div>
                    <div className="process-title">{p.title}</div>
                    <p className="process-body">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AREAS + HOURS */}
        <section className="section" data-section-id="areas" id="areas">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["21cc5cfbb9a418d0"]}</h2>
            <div className="areas-grid" style={{ marginTop: "1.5rem" }}>
              <div className="map-embed" data-reveal>
                <iframe
                  src="https://maps.google.com/maps?q=Wath%20upon%20Dearne%20S63&output=embed&z=12"
                  title="Map showing Wath upon Dearne S63"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div data-reveal>
                <p>{editLayerContent.scalars["3590c3bc97275c9a"]}</p>
                <ul className="areas-districts">
                  {districts.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="hours">{editLayerContent.scalars["ca59aed7f91a3a03"]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE - two column, dark ink */}
        <section className="section quote" data-section-id="quote" id="quote">
          <div className="container">
            <div className="quote-grid">
              <div className="quote-aside" data-reveal>
                <p className="eyebrow">{editLayerContent.scalars["0e006cc85e5245b6"]}</p>
                <h2>{editLayerContent.scalars["fb3c7ed5e338459e"]}</h2>
                <p className="quote-lead">
                  {editLayerContent.scalars["576ed21c6ab0fd4e"]}</p>
                <dl className="quote-details">
                  <div><dt>Call</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></dd></div>
                  <div><dt>Based</dt><dd>{editLayerContent.scalars["6ee41aaf2eaa711d"]}</dd></div>
                  <div><dt>Hours</dt><dd>{editLayerContent.scalars["f2c7bbb60e21fdef"]}</dd></div>
                </dl>
              </div>
              <div className="quote-formwrap" data-reveal>
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">Unique Fencing &amp; Landscapes</div>
              <p style={{ marginTop: "0.5rem", maxWidth: "34ch" }}>Fencing, gates, decking and landscaping across Wath upon Dearne and the Dearne Valley.</p>
              <p style={{ marginTop: "0.5rem" }}><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></p>
            </div>
            <div>
              <h4>{editLayerContent.scalars["6e873bb9481be806"]}</h4>
              <ul className="footer-links">
                <li>Wath upon Dearne</li>
                <li>Brampton Bierlow</li>
                <li>Swinton</li>
                <li>Mexborough</li>
                <li>Wombwell</li>
                <li>Rotherham</li>
              </ul>
              <h4 style={{ marginTop: "1.25rem" }}>{editLayerContent.scalars["2a5376aff8ab3796"]}</h4>
              <p style={{ margin: 0 }}>Mon to Fri 7am-6pm, Sat 7am-4pm</p>
            </div>
            <div>
              <h4>{editLayerContent.scalars["51e17a0cc5680db9"]}</h4>
              <ul className="footer-links">
                <li><a href="#work">Work</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#areas">Areas</a></li>
                <li><a href="#quote">Get a quote</a></li>
                <li><a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read our Google reviews</a></li>
              </ul>
            </div>
          </div>
          <p className="footer-credit">
            Website by <a href="https://webfortradesuk.co.uk" target="_blank" rel="noopener noreferrer">WebForTrades</a>
          </p>
        </div>
      </footer>

      <div id="mobile-quote-bar" aria-hidden="true">
        <a className="btn btn-primary" href="#quote">{editLayerContent["67e5bc5903e3cad6"]}</a>
      </div>

      <SiteEnhancements />
    </>
  );
}
