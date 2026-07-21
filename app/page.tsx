import { SiteEnhancements } from "@/components/SiteEnhancements";
import { QuoteForm } from "@/components/QuoteForm";

const PHONE = "07743 187856";
const PHONE_TEL = "07743187856";
const GOOGLE_URL = "https://maps.google.com/?cid=3943460851961625417";

// Services derived from the work shown (closed-board and arched-top fencing, timber
// and metal gates, decking, garden rooms / summerhouses, log and bin stores, sleeper
// walls) and the review evidence (whole gardens transformed, gates made and fitted,
// summerhouse built). Single gold dot marker per row.
const services = [
  {
    name: "Fencing",
    desc: "Closed-board and panel fencing with concrete posts and gravel boards, set plumb and true, from a single run to the whole boundary.",
  },
  {
    name: "Gates",
    desc: "Bespoke wooden and metal gates made and hung to fit the opening, built robust and finished to match the fencing.",
  },
  {
    name: "Decking and patios",
    desc: "Timber decking and paved patios laid level and framed to the garden, ready to step straight out onto.",
  },
  {
    name: "Garden rooms and summerhouses",
    desc: "Summerhouses, garden rooms, sheds and log stores built on site, sound and weather-ready.",
  },
  {
    name: "Landscaping",
    desc: "Full garden transformations: sleeper walls, planting, stone, gravel and lighting, brought together into one finished space.",
  },
];

// HERO is 01 (finished garden build: timber-clad garden room, stone-faced raised pond,
// paved steps and fencing, well lit, no people, crops cleanly full-bleed). Gallery is
// the remaining finished work. 10 excluded (a raised deck with an unplanted soil bed).
const gallery = [
  { src: "/assets/images/02-places.webp", cap: "Closed-board fencing, Dearne Valley" },
  { src: "/assets/images/05-places.webp", cap: "Summerhouse and decking, Rotherham" },
  { src: "/assets/images/03-places.webp", cap: "Garden decking, Wath upon Dearne" },
  { src: "/assets/images/07-places.webp", cap: "Garden room build, Rotherham" },
  { src: "/assets/images/04-places.webp", cap: "Sleeper wall and lighting, Dearne Valley" },
  { src: "/assets/images/06-places.webp", cap: "Timber log store, Wath upon Dearne" },
  { src: "/assets/images/09-places.webp", cap: "Bespoke bin store, Rotherham" },
  { src: "/assets/images/08-places.webp", cap: "Metal gates and railings, Rotherham" },
];

const stats = [
  { num: "5.0", label: "Google rating" },
  { num: "55", label: "Google reviews" },
  { num: "6 days", label: "Monday to Saturday" },
];

const districts = [
  "Brampton Bierlow", "Swinton", "Mexborough", "Wombwell", "Bolton upon Dearne", "Goldthorpe",
  "Rawmarsh", "Kilnhurst", "Elsecar", "Hoyland", "Conisbrough", "Rotherham",
];

const marquee = [
  "5.0 on Google", "55 local reviews", "Wath upon Dearne S63", "Fencing and bespoke gates",
  "Decking and garden rooms", "Monday to Saturday",
];

const reviews = [
  {
    text: `Cannot recommend Ricky enough. He has completely transformed our garden and brought the ideas in my head to life, and the finished product is better than I could have ever imagined. Not only does Ricky take great pride in his work and finish everything to perfection, he is such a nice and friendly bloke too and was a pleasure to have working at our home.`,
    by: "Lauren, Google review",
  },
  {
    text: `Ricky supplied and fitted new wooden gates and posts for us, and made the whole experience a pleasure. He was on time every day he worked, and also when he came out to quote. He talked through every detail and option of what we could have, and his time-served trade experience shines through. The job went exactly to plan and the end result is superb.`,
    by: "Warren, Google review",
  },
  {
    text: `After being happy with a fence fitting earlier in the year, I am delighted again with the summerhouse Ricky has built for me. His work ethic was fantastic, always tidied up after himself and always communicated well. From quoting I could see he wanted the job and enjoyed the project itself. The quality of work was amazing and ended up being better than I imagined.`,
    by: "Martin, Google review",
  },
  {
    text: `Ricky has done an unbelievable job, we are absolutely blown away with how it has turned out. Can't thank you enough, top service, always on time even in the pouring rain.`,
    by: "Lisa, Google review",
  },
];

const process = [
  { n: "01", title: "Come out and quote", body: "Ricky visits, looks at the garden or boundary, talks through the options and gives you a straight price in person." },
  { n: "02", title: "Agree the design and materials", body: "You settle on the fencing, gates or garden layout and the materials, so you know exactly what is going in." },
  { n: "03", title: "Built on site", body: "The fencing, gates, decking or landscaping is built and set true, with the work kept neat as it goes." },
  { n: "04", title: "Finished and left tidy", body: "The job is finished to plan, checked over, and the garden left clean and ready to use." },
];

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
            <img src="/assets/images/01-places.webp" alt="Finished garden build by Unique Fencing & Landscapes in Wath upon Dearne, with a timber-clad garden room, stone-faced pond and fencing" loading="eager" />
          </div>
          <div className="hero-scrim" />
          <div className="container hero-inner">
            <p className="eyebrow">Fencing &amp; landscaping, Wath upon Dearne S63</p>
            <h1>Fencing and landscaping in Wath upon Dearne, built to last.</h1>
            <p className="hero-sub">
              Unique Fencing &amp; Landscapes builds closed-board fencing, bespoke gates, decking and full garden transformations across the Dearne Valley and Rotherham, set out true and left tidy.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#quote">Get a quote</a>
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
            <p className="eyebrow" data-reveal>What sets the work apart</p>
            <div className="difference-item" data-reveal>
              <h3>Built and finished to a bespoke standard.</h3>
              <p>From closed-board fencing to gates, decking and whole gardens, the work is built on site and finished to the standard homeowners hoped for, and often better than they imagined.</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>Time-served, and quoted in <span className="accent-text">person</span>.</h3>
              <p>Ricky comes out to look at the job, talks through the materials and options, and gives a straight price, with years of trade experience behind every fence, gate and garden.</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>On time, and left tidy.</h3>
              <p>The job turns up when it should, even in the rain, gets done to plan, and the garden is left clean at the end, the part customers mention again and again.</p>
            </div>
            <div className="stats-band" data-reveal>
              {stats.map((s) => (
                <div className="stat" key={s.label}>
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
            <h2 data-reveal>What Ricky builds</h2>
            <p className="section-intro" data-reveal>Fencing and landscaping work across Wath upon Dearne and the Dearne Valley, from a single fence run to a whole garden.</p>
            <div style={{ marginTop: "1.5rem" }}>
              {services.map((s) => (
                <div className="service-row" key={s.name} data-reveal>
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
            <h2 data-reveal>Recent fencing and garden work</h2>
            <p className="section-intro" data-reveal>A selection of finished fencing, gates, decking and garden builds from around the Dearne Valley.</p>
            <div className="gallery-masonry" style={{ marginTop: "1.5rem" }}>
              {gallery.map((g) => (
                <figure className="gallery-item" key={g.src}>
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
            <h2 data-reveal>What Dearne Valley homeowners say</h2>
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
            <p className="eyebrow" data-reveal>How a job works</p>
            <div className="process-grid">
              {process.map((p) => (
                <div className="process-step" key={p.n} data-reveal>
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
            <h2 data-reveal>Where Ricky works</h2>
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
                <p>Based in Wath upon Dearne, Ricky covers the Dearne Valley and the wider Rotherham and Barnsley area, from Brampton Bierlow and Swinton across to Mexborough, Wombwell and Rawmarsh.</p>
                <ul className="areas-districts">
                  {districts.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="hours">Monday to Friday, 7am to 6pm. Saturday, 7am to 4pm.</p>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE - two column, dark ink */}
        <section className="section quote" data-section-id="quote" id="quote">
          <div className="container">
            <div className="quote-grid">
              <div className="quote-aside" data-reveal>
                <p className="eyebrow">Get in touch</p>
                <h2>Get a quote for your fencing or garden project</h2>
                <p className="quote-lead">
                  Tell Ricky about the job - the boundary, gates, decking or garden you&apos;re after and roughly when - and he&apos;ll come back to you with a price. Photos of the space help if you have them.
                </p>
                <dl className="quote-details">
                  <div><dt>Call</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></dd></div>
                  <div><dt>Based</dt><dd>Wath upon Dearne, S63</dd></div>
                  <div><dt>Hours</dt><dd>Mon to Fri 7am-6pm, Sat 7am-4pm</dd></div>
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
              <h4>Areas</h4>
              <ul className="footer-links">
                <li>Wath upon Dearne</li>
                <li>Brampton Bierlow</li>
                <li>Swinton</li>
                <li>Mexborough</li>
                <li>Wombwell</li>
                <li>Rotherham</li>
              </ul>
              <h4 style={{ marginTop: "1.25rem" }}>Hours</h4>
              <p style={{ margin: 0 }}>Mon to Fri 7am-6pm, Sat 7am-4pm</p>
            </div>
            <div>
              <h4>Site</h4>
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
        <a className="btn btn-primary" href="#quote">Get a quote</a>
      </div>

      <SiteEnhancements />
    </>
  );
}
