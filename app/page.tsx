'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import GhatIllustration from './components/GhatIllustration';
import Lotus from './components/Lotus';
import ScrollFrameSequence from './components/ScrollFrameSequence';
import { chapterAt, chapterLocalProgress, sizeBlend } from './lib/bottleTimeline';

const editions = [
  { name: 'Heritage', tone: '#6f1725', type: 'CLASSIC', size: '250 ML', role: 'Keepsake', detail: 'A pocket keepsake for the journey and the altar of a guest room.' },
  { name: 'Royal', tone: '#9b7430', type: 'PREMIUM', size: '500 ML', role: 'Welcome', detail: 'An heirloom finish for the table of honour and the first glass of a stay.' },
  { name: 'Sacred Blue', tone: '#285875', type: 'SERENE', size: '500 ML', role: 'Finish', detail: 'A cool river note — the same 500 ml welcome in a quieter palette.' },
  { name: 'Divine Green', tone: '#385941', type: 'NATURE', size: '500 ML', role: 'Finish', detail: 'Inspired by the living riverbank. A finish, not a different product.' },
];

const skus = [
  { size: '250 ml', title: 'The keepsake', copy: 'A bottle small enough to travel, generous enough to remember Nashik by. For civic gifts, delegate desks, and a guest’s nightstand.' },
  { size: '500 ml', title: 'The welcome', copy: 'The table bottle. For five-star trays, municipal hospitality, and any room that should feel like the ghats are near.' },
];

const audiences = [
  { name: 'Municipal corporations', copy: 'A civic gift of Godavari — for visiting dignitaries, sister cities, and the city’s own table of honour.' },
  { name: 'Five-star hotels', copy: 'A signature welcome that says Nashik before a word is spoken. Tray, suite, and banquet.' },
  { name: 'Government delegates', copy: 'Presented as the Sangrah box: a measured, ceremonial gift for state and protocol.' },
];

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [edition, setEdition] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pageScroll, setPageScroll] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const story = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const read = () => {
      let progress = 0;
      if (story.current) {
        const rect = story.current.getBoundingClientRect();
        const span = story.current.offsetHeight - window.innerHeight;
        progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, span)));
      }
      setScrollProgress(progress);
      setPageScroll(Math.min(1, window.scrollY / Math.max(1, window.innerHeight)));
    };
    window.addEventListener('scroll', read, { passive: true });
    read();
    return () => window.removeEventListener('scroll', read);
  }, []);

  const chapter = chapterAt(scrollProgress);
  const local = chapterLocalProgress(scrollProgress, chapter);
  const blend = sizeBlend(scrollProgress);
  const sizeLabel = blend < 0.5 ? '250 ml' : '500 ml';
  const closeMenu = () => setMobileMenu(false);
  const active = editions[edition];
  const crossfade = reducedMotion ? 1 : Math.max(0, Math.min(1, (scrollProgress - 0.62) / 0.06));
  const splashProgress = reducedMotion ? 1 : Math.max(0, Math.min(1, scrollProgress / 0.68));
  const studioProgress = reducedMotion ? 1 : Math.max(0, Math.min(1, (scrollProgress - 0.62) / 0.38));

  const layer = (depth: number, extraX = 0, extraY = 0) => {
    const mx = reducedMotion ? 0 : pointer.x * depth * 18;
    const my = reducedMotion ? 0 : pointer.y * depth * 12;
    const sy = reducedMotion ? 0 : pageScroll * depth * -70;
    return { transform: `translate3d(${mx + extraX}px, ${my + sy + extraY}px, 0)` };
  };

  return (
    <main className="padmapur-site">
      <header className="pad-nav">
        <a className="brand-lockup" href="#top" aria-label="Padmapur home"><Lotus /><span><b>पद्मपुर</b><small>KUMBHA JAL</small></span></a>
        <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X /> : <Menu />}</button>
        <nav className={mobileMenu ? 'pad-links pad-links-open' : 'pad-links'}>
          <a href="#story" onClick={closeMenu}>THE STORY</a>
          <a href="#bottle" onClick={closeMenu}>THE BOTTLE</a>
          <a href="#editions" onClick={closeMenu}>COLLECTION</a>
          <a href="#hospitality" onClick={closeMenu}>GIFTING</a>
        </nav>
        <a href="mailto:namaste@padmapur.in?subject=Padmapur%20hospitality%20enquiry" className="nav-order">ENQUIRE <ArrowUpRight size={14} /></a>
      </header>

      <section
        className="pad-hero"
        id="top"
        onMouseMove={(event) => {
          if (reducedMotion) return;
          const rect = event.currentTarget.getBoundingClientRect();
          setPointer({
            x: (event.clientX - rect.left) / rect.width - 0.5,
            y: (event.clientY - rect.top) / rect.height - 0.5,
          });
        }}
      >
        <div className="hero-halo" style={layer(0.12)} />
        <div className="hero-copy-pad">
          <p className="kicker"><i /> KUMBH JAL FOR THE TABLE OF HONOUR</p>
          <h1>Carry a little<br /><em>of the sacred.</em></h1>
          <p>250 ml and 500 ml of Godavari, presented as Padmapur Kumbha Jal — a civic and hospitality gift for Nashik Simhastha 2027.</p>
          <a href="#bottle" className="hero-discover">BEGIN THE JOURNEY <span><ArrowDown size={15} /></span></a>
          <div className="hero-index"><span>250 ML · 500 ML</span><span>NASHIK · TRIMBAKESHWAR · 2027</span></div>
        </div>
        <div className="hero-product">
          <div className="hero-orbit orbit-a" style={layer(0.08)} />
          <div className="hero-orbit orbit-b" style={layer(0.14)} />
          <div className="sun-disc" style={layer(0.06)} />
          <div className="hero-ghat-wrap" style={layer(0.22)}>
            <GhatIllustration className="hero-ghat" />
          </div>
          <div className="hero-gold-dust" style={layer(0.4)} aria-hidden="true" />
          <div className="hero-bottle-wrap" style={layer(0.55)}>
            <ScrollFrameSequence
              folder="/Product_reveal_of_water_bottle_78c776a0-ezgif-split"
              frames={120}
              progress={reducedMotion ? 1 : 0.52 + pageScroll * 0.48}
              label="Padmapur bottle emerging from darkness in a cinematic product reveal"
              className="hero-product-sequence"
              fit="contain"
            />
          </div>
          <span className="hero-side-note">A GIFT OF PLACE · 250 & 500 ML</span>
          <div className="product-plinth"><span>01</span><i /><span>{active.name.toUpperCase()} · {active.size}</span></div>
        </div>
        <div className="hero-bottom-note"><span>SCROLL TO BEGIN THE JOURNEY</span><i /></div>
        <div className="hero-watermark" style={layer(0.04)}>पद्मपुर</div>
      </section>

      <section className="preorder-strip" aria-label="Pre-orders are open">
        <Lotus />
        <span className="preorder-status">PRE-ORDERS OPEN</span>
        <span className="preorder-copy">Be among the first to welcome Padmapur.</span>
        <a href="mailto:namaste@padmapur.in?subject=Padmapur%20pre-order%20enquiry">JOIN THE FIRST EDITION <ArrowUpRight size={13} /></a>
      </section>

      <section className="manifesto" id="story">
        <div className="manifesto-top"><p className="kicker"><i /> A PLACE HELD IN WATER</p><span>01 / ORIGIN</span></div>
        <div className="manifesto-grid">
          <h2>Some places<br />stay with you<br /><em>long after you leave.</em></h2>
          <div className="manifesto-copy">
            <p className="lead">The river. The old stone steps. The hush before the first light.</p>
            <p>Padmapur is a gracious way to carry Nashik into a chamber, a suite, or a delegate’s hand: Godavari water, rooted in Simhastha, given as Kumbha Jal.</p>
            <a href="#ghat" className="under-link">FOLLOW THE RIVER <ArrowRight size={14} /></a>
          </div>
        </div>
        <GhatIllustration className="manifesto-illustration" />
        <div className="manifesto-caption"><span>RAMTIRTH · NASHIK</span><span>AN ARTIST’S IMPRESSION OF THE GHATS</span></div>
      </section>

      <section className={`bottle-scroll chapter-${chapter.id}`} id="bottle" ref={story}>
        <div className="bottle-sticky">
          <div className="journey-sun" style={{ transform: `translate3d(${scrollProgress * -40}px, ${scrollProgress * 30}px, 0)` }} />
          <GhatIllustration className="journey-ghat" />
          <div className="journey-river" />
          <div className="journey-gold" />
          <div className="scroll-copy">
            <p className="kicker"><i /> {chapter.kicker}</p>
            <span className="section-count">{chapter.count}</span>
            <h2>{chapter.title.split('\n')[0]}<br /><em>{chapter.emphasis}</em></h2>
            <p>{chapter.copy}</p>
            <div className="scroll-step" aria-label={`Story progress: ${chapter.progressLabel} to ${chapter.progressEnd}`}>
              <span>{chapter.progressLabel}</span>
              <div><i style={{ transform: `scaleY(${Math.max(0.04, local)})` }} /></div>
              <span>{chapter.progressEnd}</span>
            </div>
            <div className="chapter-pips" aria-hidden="true">
              {['river', 'object', 'turn', 'sizes', 'gift'].map((id) => (
                <span key={id} className={chapter.id === id ? 'pip active' : 'pip'} />
              ))}
            </div>
          </div>
          <div className="bottle-stage">
            <div className="stage-light" />
            <div className="stage-ring stage-ring-one" />
            <div className="stage-ring stage-ring-two" />
            <div className="film-sequence-layer" style={{ opacity: 1 - crossfade }} aria-hidden="true">
              <ScrollFrameSequence
                folder="/Kumbh_Jal_product_reveal_adverti_9cdde920-ezgif-split"
                frames={240}
                progress={splashProgress}
                label="A Godavari water drop rises into the Padmapur bottle, surrounded by a ceremonial splash"
                className="film-sequence-canvas"
                fit="contain"
              />
            </div>
            <div className="film-sequence-layer film-sequence-secondary" style={{ opacity: crossfade }} aria-hidden="true">
              <ScrollFrameSequence
                folder="/Product_reveal_of_water_bottle_78c776a0-ezgif-split"
                frames={120}
                progress={studioProgress}
                label="A studio-lit Padmapur bottle reveal, advanced by scroll"
                className="film-sequence-canvas"
                fit="contain"
              />
            </div>
            <span className="stage-caption">PADMAPUR · {sizeLabel.toUpperCase()} · SIMHASTHA 2027</span>
          </div>
          <div className="bottle-scroll-foot"><span>SCROLL TO TRAVEL WITH THE BOTTLE</span><span>DESIGNED IN THE SPIRIT OF NASHIK</span></div>
        </div>
      </section>

      <section className="ghat-story" id="ghat">
        <div className="ghat-image">
          <div className="ghat-sun" />
          <GhatIllustration className="large-ghat" />
          <span className="ghat-coordinate">19°59′ N &nbsp; 73°47′ E</span>
          <span className="ghat-label">GODAVARI · NASHIK</span>
        </div>
        <div className="ghat-copy">
          <p className="kicker"><i /> THE RIVER REMEMBERS</p>
          <span className="section-count">03 / THE PLACE</span>
          <h2>Where the<br /><em>Godavari gathers.</em></h2>
          <p>Nashik and Trimbakeshwar share the Simhastha across two sacred sites along the Godavari, 28 kilometres apart. Observed once every twelve years as Jupiter enters Leo, it brings pilgrims to the river ghats and Kushavarta Tirth.</p>
          <p className="ghat-small">The Nashik–Trimbakeshwar Simhastha begins in October 2026. Its principal Amrut Snan days in 2027 fall in August and September.</p>
          <a href="https://simhasthamahakumbh.maharashtra.gov.in/" target="_blank" rel="noreferrer" className="under-link">EXPLORE THE SIMHASTHA <ArrowUpRight size={14} /></a>
        </div>
        <span className="ghat-watermark">गोदावरी</span>
      </section>

      <section className="editions" id="editions">
        <div className="editions-head">
          <div>
            <p className="kicker"><i /> TWO MEASURES, FOUR FINISHES</p>
            <h2>Kumbha Jal<br /><em>in the hand.</em></h2>
          </div>
          <p>The product is the water: 250 ml as a keepsake, 500 ml as a welcome. Editions are finishes — colour and mood — not four competing bottles.</p>
        </div>
        <div className="sku-row">
          {skus.map((sku) => (
            <article key={sku.size} className="sku-card">
              <span>{sku.size}</span>
              <h3>{sku.title}</h3>
              <p>{sku.copy}</p>
            </article>
          ))}
        </div>
        <div className="edition-selector">
          {editions.map((item, index) => (
            <button key={item.name} className={edition === index ? 'edition-choice selected' : 'edition-choice'} onClick={() => setEdition(index)}>
              <span className="edition-number">0{index + 1}</span>
              <span className="edition-title">{item.name}</span>
              <span className="edition-type">{item.size} · {item.role}</span>
              <i style={{ background: item.tone }} />
            </button>
          ))}
        </div>
        <div className="edition-display">
          <div className="edition-art-wrap">
            <img className="edition-product-frame" src="/Product_reveal_of_water_bottle_78c776a0-ezgif-split/ezgif-frame-120.jpg" alt="Photographed Padmapur Kumbha Jal bottle, from the uploaded product film" loading="lazy" decoding="async" />
          </div>
          <div className="edition-info">
            <span className="edition-label">0{edition + 1} — {active.size} {active.role.toUpperCase()}</span>
            <h3>{active.name}<br /><em>Kumbha Jal</em></h3>
            <p>{active.detail} A temple illustrated label, maroon-and-gold seal and the river story in every considered detail.</p>
            {edition !== 0 && <p className="edition-photo-note">The uploaded product film shows the Heritage bottle; this photograph is a reference for the collection finishes.</p>}
            <div className="edition-specs">
              <span><b>{active.size}</b><small>FORMAT</small></span>
              <span><b>GODAVARI</b><small>COLLECTION</small></span>
              <span><b>2027</b><small>SIMHASTHA</small></span>
            </div>
            <a href="mailto:namaste@padmapur.in?subject=Padmapur%20edition%20enquiry" className="edition-cta">ENQUIRE ABOUT THIS EDITION <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="hospitality" id="hospitality">
        <div className="hospitality-copy">
          <p className="kicker"><i /> A WELCOME THAT MEANS MORE</p>
          <span className="section-count">04 / GIFTING</span>
          <h2>Given first to<br /><em>the city itself.</em></h2>
          <p>Padmapur begins with municipal corporations, five-star hotels, and government delegates. The Sangrah box is the gesture. Corporate gifting is the chapter that follows.</p>
          <div className="audience-grid">
            {audiences.map((item) => (
              <article key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
            <article className="audience-next">
              <h3>Corporate gifting</h3>
              <p>The next chapter — boardrooms and houses of business, once the civic and hospitality tables are set.</p>
            </article>
          </div>
          <a href="mailto:namaste@padmapur.in?subject=Padmapur%20gifting%20enquiry" className="hospitality-link">CREATE A SIGNATURE GIFT <span><ArrowUpRight size={14} /></span></a>
        </div>
        <div className="gift-scene-pad">
          <div className="gift-aura-pad" />
          <div className="gift-box-pad">
            <div className="gift-box-inside"><span>पद्मपुर</span><Lotus /><small>A GIFT OF GODAVARI</small><GhatIllustration /></div>
            <div className="gift-box-front"><Lotus /><span>PADMAPUR · KUMBHA JAL</span></div>
            <div className="gift-box-lid"><span>पद्मपुर</span><small>NASHIK · SIMHASTHA 2027</small><GhatIllustration /></div>
          </div>
          <span className="gift-caption">THE SANGRAH BOX · A GESTURE OF PLACE</span>
        </div>
      </section>

      <section className="closing-pad">
        <Lotus className="closing-lotus" />
        <p className="kicker"><i /> A SACRED MOMENT, BEAUTIFULLY GIVEN</p>
        <h2>Let the river<br /><em>travel with you.</em></h2>
        <a href="mailto:namaste@padmapur.in?subject=Namaste%20Padmapur" className="closing-cta">BEGIN A CONVERSATION <ArrowUpRight size={14} /></a>
        <div className="closing-engraving">पद्मपुर</div>
      </section>
      <footer className="pad-footer">
        <a className="footer-brand" href="#top">पद्मपुर <small>KUMBHA JAL</small></a>
        <span>GODAVARI COLLECTION · NASHIK · 2027</span>
        <span>CRAFTED IN THE SPIRIT OF PLACE</span>
        <a href="#top">BACK TO THE BEGINNING ↑</a>
      </footer>
    </main>
  );
}
