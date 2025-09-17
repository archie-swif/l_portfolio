import React from 'react';

// ==============================
// CRA‑READY PORTFOLIO (React + TypeScript)
// ==============================
// Drop this file into src/App.tsx of a Create‑React‑App TypeScript project.
// Images: put optimized JPGs into public/images/ and reference with
//   process.env.PUBLIC_URL + '/images/<filename>.jpg'
// No Tailwind or external UI libs required.

// ---- Types ----
type Artwork = {
  title: string;
  size: string;
  year: string;
  img: string; // full URL built with PUBLIC_URL
  tags?: string[];
};

type Show = { when: string; what: string; where: string; link?: string };

// ---- Data ----
const artworks: Artwork[] = [
  {
    title: 'Midnight Spiral',
    size: '11×14 in — acrylic on canvas',
    year: '2025',
    img: process.env.PUBLIC_URL + '/images/midnight_spiral.jpg',
    tags: ['acrylic', 'black/monochrome'],
  },
  {
    title: 'Grief for My Cat',
    size: '12×16 in — acrylic on canvas',
    year: '2025',
    img: process.env.PUBLIC_URL + '/images/grief_for_cat.jpg',
    tags: ['acrylic', 'personal'],
  },
  {
    title: 'Orange‑Red Day, SF',
    size: '20×24 in — mixed media',
    year: '2024',
    img: process.env.PUBLIC_URL + '/images/orange_red_day.jpg',
    tags: ['mixed media', 'ink'],
  },
  {
    title: 'Triangles & Stories No.7',
    size: '18×24 in — acrylic + Japanese ink',
    year: '2025',
    img: process.env.PUBLIC_URL + '/images/triangles_stories7.jpg',
    tags: ['series', 'ink'],
  },
  {
    title: 'Blue Orbit',
    size: '16×20 in — watercolor on paper (framed)',
    year: '2023',
    img: process.env.PUBLIC_URL + '/images/blue_orbit.jpg',
    tags: ['watercolor'],
  },
];

const shows: Show[] = [
  { when: 'Nov 2025', what: 'Group Show — Noir/Black', where: 'San Francisco, CA', link: '#' },
  { when: 'Aug 2025', what: 'Open Studios — Mission', where: 'San Francisco, CA', link: '#' },
];

// ---- Utilities ----
const sectionStyle: React.CSSProperties = { padding: '56px 0', borderTop: '1px solid #e5e5e5' };
const containerStyle: React.CSSProperties = { maxWidth: 1120, margin: '0 auto', padding: '0 16px' };
const h2Style: React.CSSProperties = { fontSize: 28, fontWeight: 600, margin: '0 0 16px' };

function FallbackImage({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  const [s, setS] = React.useState(src);
  return (
    <img
      src={s}
      alt={alt}
      style={style}
      onError={() => setS('https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1600&auto=format&fit=crop')}
    />
  );
}

function ArtworkCard({ a }: { a: Artwork }) {
  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
      <div style={{ width: '100%', aspectRatio: '4 / 5', background: '#f3f3f3' as any }}>
        <FallbackImage src={a.img} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontWeight: 600 }}>{a.title}</div>
        <div style={{ color: '#666', fontSize: 14, marginTop: 4 }}>
          {a.size} · {a.year}
        </div>
        {a.tags && a.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {a.tags.map((t, i) => (
              <span key={i} style={{ fontSize: 11, padding: '4px 8px', borderRadius: 999, background: '#f3f3f3' }}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#fafafa', color: '#111' }}>
      {/* Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(6px)',
          borderBottom: '1px solid #e5e5e5',
        }}
      >
        <div style={{ ...containerStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px' }}>
          <a href="#home" style={{ fontWeight: 600, letterSpacing: 1 }}>LEYLA NOBATOVA</a>
          <nav style={{ display: 'flex', gap: 16, fontSize: 14 }}>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#cv">CV</a>
            <a href="#contact">Contact</a>
            <a href="#shop">Shop</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" style={{ padding: '72px 0' }}>
        <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '1fr', gap: 24 }}>
          <div>
            <h1 style={{ fontSize: 42, lineHeight: 1.05, margin: 0, fontWeight: 600 }}>Shapes & Stories, <span style={{ color: '#555' }}>ink over impulse</span></h1>
            <p style={{ marginTop: 16, fontSize: 18, color: '#555', maxWidth: 680 }}>
              Acrylic, watercolor & Japanese ink by Leyla Nobatova — abstract works exploring geometry, grief, and color as memory.
            </p>
            <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
              <a href="#work" style={{ padding: '12px 16px', borderRadius: 16, background: '#111', color: '#fff', textDecoration: 'none' }}>View Portfolio</a>
              <a href="#contact" style={{ padding: '12px 16px', borderRadius: 16, border: '1px solid #ddd', textDecoration: 'none' }}>Inquiries</a>
            </div>
          </div>
          <div>
            <div style={{ width: '100%', maxWidth: 640, aspectRatio: '4 / 5', borderRadius: 24, overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}>
              <FallbackImage src={process.env.PUBLIC_URL + '/images/midnight_spiral.jpg'} alt="Leyla artwork hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Work Grid */}
      <section id="work" style={sectionStyle}>
        <div style={containerStyle}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
            <h2 style={h2Style}>Selected Works</h2>
            <a href="#contact" style={{ fontSize: 14, textDecoration: 'underline' }}>Request full catalogue</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {artworks.map((a, idx) => (
              <ArtworkCard key={idx} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Statement */}
      <section id="about" style={sectionStyle}>
        <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            <h2 style={h2Style}>Artist Statement</h2>
            <div style={{ maxWidth: 760, lineHeight: 1.7 }}>
              <p>
                I paint the tension between geometry and intuition. Triangles, spirals, and fields of black anchor gestures of Japanese ink and acrylic. The work is about holding opposites: restraint and impulse, silence and noise, grief and ecstatic color.
              </p>
              <p>
                Raised among artists, I returned to painting through mixed media and watercolor. My palette often nods to San Francisco’s orange‑red skies and deep Pacific blues, layering forms until a quiet logic appears.
              </p>
            </div>
          </div>
          <div>
            <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 16, padding: 16 }}>
              <h3 style={{ margin: '0 0 8px', fontWeight: 600 }}>Bio</h3>
              <p style={{ color: '#555', fontSize: 14 }}>
                San Francisco–based artist working across acrylic, watercolor, and Japanese ink. Influences: Kandinsky, Francis Bacon, and the geometry of everyday structures.
              </p>
              <div style={{ marginTop: 12, fontSize: 14 }}>
                <div>• Lives/works: San Francisco, CA</div>
                <div>• Languages: EN / RU / UA / TM</div>
                <div>• Available for commissions & exhibitions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CV / Exhibitions */}
      <section id="cv" style={sectionStyle}>
        <div style={containerStyle}>
          <h2 style={h2Style}>Selected Exhibitions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {shows.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: 16, border: '1px solid #e5e5e5', borderRadius: 16, background: '#fff' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{s.what}</div>
                  <div style={{ color: '#666', fontSize: 14, marginTop: 2 }}>
                    <span>{s.when}</span> · <span>{s.where}</span>
                  </div>
                  {s.link && (
                    <a href={s.link} style={{ marginTop: 8, display: 'inline-block', fontSize: 14, textDecoration: 'underline' }}>Details</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop / Prints */}
      <section id="shop" style={{ ...sectionStyle, background: '#f3f3f3' }}>
        <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            <h2 style={h2Style}>Prints & Originals</h2>
            <p style={{ color: '#555', maxWidth: 760 }}>
              Limited edition giclée prints on Hahnemühle Photo Rag and select originals available. For price list and availability, get in touch or visit my Etsy shop.
            </p>
            <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
              <a href="https://etsy.com/" target="_blank" rel="noreferrer" style={{ padding: '12px 16px', borderRadius: 16, background: '#111', color: '#fff', textDecoration: 'none' }}>Visit Shop</a>
              <a href="#contact" style={{ padding: '12px 16px', borderRadius: 16, border: '1px solid #ddd', textDecoration: 'none' }}>Request Catalogue</a>
            </div>
          </div>
          <div>
            <div style={{ width: '100%', aspectRatio: '4 / 5', borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}>
              <FallbackImage src={process.env.PUBLIC_URL + '/images/triangles_stories7.jpg'} alt="Print preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={sectionStyle}>
        <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            <h2 style={h2Style}>Inquiries & Commissions</h2>
            <p style={{ color: '#555' }}>Email me with titles you’re interested in, commission ideas, or collaboration requests.</p>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'grid', gap: 8, maxWidth: 560 }}>
              <input style={{ border: '1px solid #ddd', borderRadius: 12, padding: '12px 14px' }} placeholder="Your name" />
              <input style={{ border: '1px solid #ddd', borderRadius: 12, padding: '12px 14px' }} placeholder="Email" type="email" />
              <textarea style={{ border: '1px solid #ddd', borderRadius: 12, padding: '12px 14px', minHeight: 120 }} placeholder="Message" />
              <button style={{ padding: '12px 16px', borderRadius: 16, background: '#111', color: '#fff', border: 0, cursor: 'pointer' }}>Send</button>
            </form>
          </div>
          <div>
            <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 16, padding: 16 }}>
              <h3 style={{ margin: '0 0 8px', fontWeight: 600 }}>Contact</h3>
              <div style={{ display: 'grid', gap: 6, fontSize: 14 }}>
                <a href="mailto:hello@yourdomain.com" style={{ textDecoration: 'underline' }}>hello@yourdomain.com</a>
                <a href="https://instagram.com/" style={{ textDecoration: 'underline' }}>@yourhandle</a>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ fontWeight: 600 }}>Representation</div>
                <div style={{ color: '#555', fontSize: 14 }}>Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '32px 0', borderTop: '1px solid #e5e5e5', fontSize: 14, color: '#666' }}>
        <div style={{ ...containerStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>© {new Date().getFullYear()} Leyla Nobatova. All rights reserved.</div>
          <div style={{ display: 'flex', gap: 16 }}>
            <a href="#" style={{ textDecoration: 'underline' }}>CV (PDF)</a>
            <a href="#" style={{ textDecoration: 'underline' }}>Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

