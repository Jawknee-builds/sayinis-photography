import React, { useEffect, useState } from 'react';
import './index.css';

// ─── DATA ─────────────────────────────────────────────────────────────────────

const heroSlides = [
  {
    src: 'https://images.unsplash.com/photo-1519225495810-758b631f1a15?auto=format&fit=crop&q=90&w=2000',
    label: 'Wedding Photography · Hyderabad',
    title: 'Moments That\nLast Forever',
  },
  {
    src: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?auto=format&fit=crop&q=90&w=2000',
    label: 'Portrait Sessions · Studio & Outdoor',
    title: 'Every Frame\nTells a Story',
  },
  {
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=90&w=2000',
    label: 'South Indian Weddings · Premium Coverage',
    title: 'The Art of\nYour Legacy',
  },
];

type Photo = { src: string; cat: string; label: string; tall?: boolean };

const allPhotos: Photo[] = [
  // Weddings — real photography from Unsplash
  { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Heritage Wedding' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Bridal Portrait', tall: true },
  { src: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Sacred Vows' },
  { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Royal Reception', tall: true },
  { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Grand Celebrations' },
  { src: 'https://images.unsplash.com/photo-1562788869-4ed32648eb72?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Couple Portraits' },
  { src: 'https://images.unsplash.com/photo-1519225495810-758b631f1a15?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Sangeet Night', tall: true },
  { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Reception Gala' },
  { src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&q=80&w=800', cat: 'weddings', label: 'Flower Ceremony' },
  // Portraits — professional photography
  { src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Editorial Portrait', tall: true },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Studio Portrait' },
  { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Corporate Headshot' },
  { src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Lifestyle Portrait', tall: true },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Fine Art Portrait' },
  { src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=800', cat: 'portraits', label: 'Natural Light Portrait' },
  // Events — large format celebrations
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'Grand Gala', tall: true },
  { src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'Brand Event' },
  { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'Corporate Summit' },
  { src: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'City at Dusk' },
  { src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'Concert & Live', tall: true },
  { src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800', cat: 'events', label: 'Celebration Night' },
];

const testimonials = [
  { quote: 'The Sayini\'s team covered our wedding and we had a great experience with them. The photos are absolutely breathtaking — every emotion captured perfectly.', name: 'Akhil Shisha', event: 'Wedding, Hyderabad · 2024', num: '01' },
  { quote: 'Very friendly team, on-time delivery, and so trustworthy. I was worried before the wedding but they made everything seamless. Highly recommend!', name: 'Reddy Navya', event: 'Wedding · Falaknuma Palace, 2024', num: '02' },
  { quote: 'The photos are beautiful and truly capture the love and joy of our wedding day. Each frame felt like a painting. An exceptional team!', name: 'Suhail David', event: 'Wedding Reception, Hyderabad · 2024', num: '03' },
  { quote: 'From pre-wedding to the reception — every shot was cinematic and full of life. Sayini\'s elevated our entire wedding album into something extraordinary.', name: 'Priya & Karthik', event: 'Telugu Wedding · 2023', num: '04' },
  { quote: 'We hired them for our corporate event and the quality blew everyone away. The team is professional, quick, and delivers world-class results.', name: 'Meghana Reddy', event: 'Corporate Event, HITEC City · 2024', num: '05' },
];

const packages = [
  {
    name: 'Signature',
    price: '35,000',
    note: 'Perfect for intimate ceremonies',
    features: ['1-Day Coverage (8 hrs)', '600+ Edited Photos', '1 Professional Photographer', 'Online Gallery & USB Delivery', 'Candid + Posed Coverage'],
  },
  {
    name: 'Heritage',
    price: '65,000',
    note: 'Our most-loved package',
    featured: true,
    features: ['2-Day Wedding Coverage', '1500+ Edited Photos', '2 Photographers + 1 Videographer', 'Cinematic Highlight Reel', 'Pre-Wedding Shoot Included', 'Premium Album (30 Pages)', 'Priority Online Gallery'],
  },
  {
    name: 'Royal',
    price: '1,10,000',
    note: 'The complete legacy package',
    features: ['3-Day Full Coverage', '3000+ Edited Photos', 'Full Crew (3 Photographers)', '4K Cinematic Wedding Film', 'Pre-Wedding + Mehendi + Reception', 'Luxury Album (50 Pages)', 'Drone Coverage', 'Dedicated Album Designer'],
  },
];

// ─── APP ───────────────────────────────────────────────────────────────────────

const App = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorActive, setCursorActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [filter, setFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ open: boolean; idx: number }>({ open: false, idx: 0 });

  // Auto-rotate hero
  useEffect(() => {
    const timer = setInterval(() => setHeroIdx(i => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  // Scroll reveal + navbar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.93) {
          el.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(onScroll, 100);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Custom cursor
  useEffect(() => {
    const move = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setCursorActive(!!(t.closest('a, button, .masonry-item, .testi-card, .package-card')));
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); };
  }, []);

  // Keyboard lightbox
  useEffect(() => {
    if (!lightbox.open) return;
    const filtered = filter === 'all' ? allPhotos : allPhotos.filter(p => p.cat === filter);
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(l => ({ ...l, open: false }));
      if (e.key === 'ArrowRight') setLightbox(l => ({ ...l, idx: (l.idx + 1) % filtered.length }));
      if (e.key === 'ArrowLeft') setLightbox(l => ({ ...l, idx: (l.idx - 1 + filtered.length) % filtered.length }));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox.open, filter]);

  const filtered = filter === 'all' ? allPhotos : allPhotos.filter(p => p.cat === filter);

  const openLightbox = (globalIdx: number) => setLightbox({ open: true, idx: globalIdx });
  const closeLightbox = () => setLightbox(l => ({ ...l, open: false }));
  const lbNext = () => setLightbox(l => ({ ...l, idx: (l.idx + 1) % filtered.length }));
  const lbPrev = () => setLightbox(l => ({ ...l, idx: (l.idx - 1 + filtered.length) % filtered.length }));

  return (
    <div className="App">
      {/* ── CURSOR ── */}
      <div className="cursor-dot" style={{ left: cursorPos.x, top: cursorPos.y }} />
      <div className={`cursor-ring ${cursorActive ? 'active' : ''}`} style={{ left: cursorPos.x, top: cursorPos.y }} />

      {/* ── LIGHTBOX ── */}
      <div className={`lightbox ${lightbox.open ? 'open' : ''}`} onClick={closeLightbox}>
        <button className="lb-close" onClick={closeLightbox}>✕</button>
        <button className="lb-nav lb-prev" onClick={e => { e.stopPropagation(); lbPrev(); }}>‹</button>
        <img src={filtered[lightbox.idx]?.src} alt="" onClick={e => e.stopPropagation()} />
        <button className="lb-nav lb-next" onClick={e => { e.stopPropagation(); lbNext(); }}>›</button>
        <div className="lb-counter">{lightbox.idx + 1} / {filtered.length}</div>
      </div>

      {/* ── WHATSAPP FLOAT ── */}
      <a href="https://wa.me/919700301713?text=Hi%20Sayini's%20Photography!%20I'd%20like%20to%20book%20a%20session."
        className="wa-float" target="_blank" rel="noopener noreferrer">
        <span className="wa-label">Chat to Book</span>
        <svg viewBox="0 0 448 512">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.7 69.4 27 106.1 27.1h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.5-11.3 2.5-2.5 5.6-6.5 8.3-9.8 2.8-3.3 3.7-5.6 5.6-9.3 1.8-3.7.9-6.9-.5-9.8-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
      </a>

      {/* ── NAVBAR ── */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="/" className="logo">
          <img src="/logo.png" alt="Sayini's Photography" className="logo-img" />
        </a>
        <div className="nav-links">
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#packages">Packages</a>
          <a href="#testimonials">Reviews</a>
          <a href="https://wa.me/919700301713" className="nav-cta" target="_blank" rel="noopener noreferrer">Book Now</a>
        </div>
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE DRAWER ── */}
      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a>
        <a href="https://wa.me/919700301713" className="drawer-cta" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Book Now</a>
      </div>

      {/* ── HERO SLIDER ── */}
      <section className="hero">
        {heroSlides.map((slide, i) => (
          <div key={i} className={`hero-slide ${i === heroIdx ? 'active' : ''}`}>
            <img src={slide.src} alt={slide.label} />
          </div>
        ))}
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-label">{heroSlides[heroIdx].label}</span>
          <h1>{heroSlides[heroIdx].title.split('\n').map((line, i) => (
            <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>
          ))}</h1>
          <div className="hero-actions">
            <a href="#portfolio" className="btn-gold"><span>View Portfolio</span></a>
            <a href="https://wa.me/919700301713" className="btn-ghost" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
          </div>
        </div>
        <div className="hero-slider-dots">
          {heroSlides.map((_, i) => (
            <span key={i} className={i === heroIdx ? 'cur' : ''} onClick={() => setHeroIdx(i)} />
          ))}
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="stats-strip">
        {[
          { num: '500+', label: 'Weddings Covered' },
          { num: '19', label: '5-Star Reviews' },
          { num: '8+', label: 'Years in Hyderabad' },
          { num: '3', label: 'Expert Photographers' },
        ].map((s, i) => (
          <div key={i} className="stat-item reveal">
            <div className="stat-num">{s.num}</div>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <main>
        {/* ── PORTFOLIO ── */}
        <section className="portfolio-section textured" id="portfolio">
          <div style={{ textAlign: 'center', padding: '0 6% 3rem' }}>
            <span className="section-label reveal">Our Work</span>
            <h2 className="section-title reveal">The Exhibition</h2>
          </div>

          <div className="portfolio-filters reveal">
            {['all', 'weddings', 'portraits', 'events'].map(cat => (
              <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}>
                {cat === 'all' ? 'All Work' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="masonry">
            {filtered.map((photo, i) => (
              <div key={photo.src + i} className="masonry-item" onClick={() => openLightbox(i)}
                style={{ cursor: 'pointer' }}>
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading={i < 6 ? 'eager' : 'lazy'}
                  style={{ aspectRatio: photo.tall ? '2/3' : '4/3' }}
                />
                <div className="masonry-item-overlay">
                  <span className="masonry-item-label">{photo.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="portfolio-cta">
            <a href="https://wa.me/919700301713?text=Hi!%20I%27d%20love%20to%20see%20more%20of%20your%20portfolio."
              className="btn-gold" target="_blank" rel="noopener noreferrer"><span>See Full Gallery on WhatsApp</span></a>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="about-section" id="about">
          <div className="about-visual">
            <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000" alt="Sayini at work" />
          </div>
          <div className="about-text">
            <span className="section-label reveal">The Lens</span>
            <h2 className="section-title reveal">Hyderabad's Most<br />Trusted Eye</h2>
            <div className="gold-line reveal" />
            <p className="reveal reveal-delay-1">
              At Sayini's Photography, we don't just take photos — we archive legacies. Based in the heart of Hyderabad, we've spent over 8 years capturing the grandeur of Telugu weddings, from intimate family ceremonies to royal receptions at Falaknuma Palace.
            </p>
            <p className="reveal reveal-delay-2">
              Our philosophy is simple: every frame should feel like a painting. We work in the background so your day unfolds naturally, then deliver images that will make you emotional for decades to come.
            </p>
            <div className="signature reveal reveal-delay-3">— Sayini's Team</div>
            <div style={{ marginTop: '2.5rem' }} className="reveal reveal-delay-3">
              <a href="https://wa.me/919700301713" className="btn-gold" target="_blank" rel="noopener noreferrer">
                <span>Start a Conversation</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── PACKAGES ── */}
        <section className="packages-section textured" id="packages">
          <div className="packages-header">
            <span className="section-label reveal">Investment</span>
            <h2 className="section-title reveal">Packages & Pricing</h2>
            <p className="reveal">Every love story is unique. Choose the package that fits your vision, or let us craft a custom plan for you.</p>
          </div>
          <div className="packages-grid reveal">
            {packages.map((pkg, i) => (
              <div key={i} className={`package-card ${pkg.featured ? 'featured' : ''}`}>
                <span className="pkg-name">{pkg.name}</span>
                <div className="pkg-price"><sub>₹</sub>{pkg.price}</div>
                <span className="pkg-note">{pkg.note}</span>
                <div className="pkg-divider" />
                <ul className="pkg-features">
                  {pkg.features.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>
                <a href={`https://wa.me/919700301713?text=Hi!%20I%27m%20interested%20in%20the%20${encodeURIComponent(pkg.name)}%20package.`}
                  className="btn-gold" target="_blank" rel="noopener noreferrer">
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            ))}
          </div>
          <p className="reveal" style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--muted)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            All packages are customisable. Contact us for destination weddings &amp; bulk event bookings.
          </p>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="testimonials-section" id="testimonials">
          <div style={{ padding: '0 6%' }}>
            <span className="section-label reveal">Client Stories</span>
            <h2 className="section-title reveal">Real Words,<br />Real Moments</h2>
          </div>
          <div className="testimonials-track" style={{ padding: '0 6%' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="testi-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="testi-stars">{Array(5).fill(0).map((_, j) => <span key={j}>★</span>)}</div>
                <p className="testi-quote">"{t.quote}"</p>
                <div className="testi-name">{t.name}</div>
                <div className="testi-event">{t.event}</div>
                <div className="testi-num">{t.num}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT STRIP ── */}
        <div style={{ padding: '3rem 0 8rem' }}>
          <div className="contact-strip reveal" id="contact">
            <div className="contact-strip-text">
              <h2>Ready to Document<br /><em>Your Story?</em></h2>
              <p>We're currently booking for late 2025 &amp; 2026 weddings.<br />Reach out now to check availability.</p>
            </div>
            <div className="contact-strip-actions">
              <a href="https://wa.me/919700301713?text=Hi%20Sayini's!%20I'd%20like%20to%20discuss%20my%20event."
                className="btn-gold" target="_blank" rel="noopener noreferrer">
                <span>WhatsApp Us</span>
              </a>
              <a href="tel:+919700301713" className="btn-ghost">Call +91 97003 01713</a>
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer className="footer">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="/" className="logo">
                <img src="/logo.png" alt="Sayini's Photography" className="logo-img footer-logo-img" />
              </a>
              <p>Hyderabad's premium wedding and portrait photography studio. We capture legacies, not just moments.</p>
            </div>
            <div className="footer-col">
              <h5>Explore</h5>
              <a href="#portfolio" className="footer-link">Portfolio</a>
              <a href="#about" className="footer-link">About Us</a>
              <a href="#packages" className="footer-link">Packages</a>
              <a href="#testimonials" className="footer-link">Reviews</a>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <a href="https://wa.me/919700301713" className="footer-link" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="tel:+919700301713" className="footer-link">+91 97003 01713</a>
              <span className="footer-link" style={{ cursor: 'default' }}>Hyderguda, Hyderabad</span>
              <span className="footer-link" style={{ cursor: 'default' }}>Telangana 500044</span>
            </div>
            <div className="footer-col">
              <h5>Social</h5>
              <a href="#" className="footer-link">Instagram</a>
              <a href="#" className="footer-link">Facebook</a>
              <a href="https://www.google.com/maps/place/Sayini's+Photography" className="footer-link" target="_blank" rel="noopener noreferrer">Google Maps</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Sayini's Photography. All rights reserved.</p>
            <p>Narayanguda Rd · Hyderguda · Hyderabad</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
