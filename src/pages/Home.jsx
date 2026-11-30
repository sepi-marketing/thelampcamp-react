import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ArrowDown, Expand } from 'lucide-react';
import { home } from '../data/content.js';
import { img } from '../lib/media.js';
import { LOGO } from '../data/site.js';
import Img from '../components/Img.jsx';
import Rating from '../components/Rating.jsx';
import { AmenityGrid, BookButton, MapEmbed, Marquee, Testimonials } from '../components/Bits.jsx';
import { Parallax, Reveal, SplitText, ClipReveal, ease } from '../components/Motion.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { Wave } from '../components/Icons.jsx';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// The brand's three diagonal rounded stripes, used as windows onto the beach video.
// They widen as you scroll until the video fills the screen.
const PILLS = {
  desktop: [[40, 1000, 420, 110], [320, 1080, 690, 200], [570, 1180, 780, 640]],
  mobile: [[600, 480, 760, 70], [730, 520, 890, 110], [860, 560, 1010, 230]],
};

function Hero() {
  const ref = useRef(null);
  const video = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const stroke = useTransform(p, [0, 0.75], [190, 2800]);
  const strokeM = useTransform(p, [0, 0.75], [78, 2400]);
  const contentY = useTransform(p, [0, 0.6], ['0%', '-35%']);
  const contentO = useTransform(p, [0, 0.45], [1, 0]);
  const badgeR = useTransform(p, [0, 1], [0, 220]);
  const shade = useTransform(p, [0.5, 1], [0, 0.35]);
  const hintO = useTransform(p, [0, 0.1], [1, 0]);

  useEffect(() => {
    // Smaller video on phones; respect data-saver / reduced motion by keeping the poster only.
    const v = video.current;
    if (!v) return;
    const m = img(home.heroVideo);
    const save = navigator.connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (save) return;
    v.src = window.innerWidth < 760 ? m.sm : m.src;
    v.play().catch(() => {});
  }, []);

  const m = img(home.heroVideo);
  return (
    <section className="hero" ref={ref}>
      <div className="hero__sticky">
        <video ref={video} className="hero__video" poster={m.poster} muted loop playsInline preload="none" aria-hidden="true" />
        <motion.div className="hero__shade" style={{ opacity: shade }} />
        <svg className="hero__mask" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            {Object.entries(PILLS).map(([k, lines]) => (
              <mask id={`pills-${k}`} key={k} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
                <rect width="1600" height="900" fill="white" />
                {lines.map(([x1, y1, x2, y2], i) => (
                  <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="black" strokeLinecap="round"
                    style={{ strokeWidth: k === 'mobile' ? strokeM : stroke }} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease, delay: 0.2 + i * 0.15 }} />
                ))}
              </mask>
            ))}
          </defs>
          <rect className="hero__navy hero__navy--desktop" width="1600" height="900" mask="url(#pills-desktop)" />
          <rect className="hero__navy hero__navy--mobile" width="1600" height="900" mask="url(#pills-mobile)" />
        </svg>

        <motion.div className="container hero__content" style={{ y: contentY, opacity: contentO }}>
          <motion.div className="hero__badge" style={{ rotate: badgeR }} aria-hidden="false">
            <svg viewBox="0 0 200 200" role="img" aria-label={home.textPath}>
              <defs><path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text><textPath href="#badge-circle" startOffset="0" textLength="486" lengthAdjust="spacing">{home.textPath} •</textPath></text>
            </svg>
            <img src={img(LOGO).png} alt="" width="40" height="58" />
          </motion.div>
          <SplitText as="h2" className="hero__title" text={home.title} immediate delay={0.5} stagger={0.12} />
          <motion.h2 className="hero__subtitle" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.9 }}>{home.subtitle}</motion.h2>
          <motion.p className="hero__intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.05 }}>{home.intro}</motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.2 }}>
            <BookButton size="btn--lg">{home.book}</BookButton>
          </motion.div>
        </motion.div>

        <motion.div className="hero__hint" style={{ opacity: hintO }} aria-hidden="true">
          <span>Scroll</span><ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
}

function Explore() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const spin = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  return (
    <section className="explore section" ref={ref}>
      <div className="container explore__grid">
        <div className="explore__media">
          <ClipReveal className="explore__tall"><Parallax speed={0.08}><Img k={home.explore.images[0]} alt="Aerial view of The Lamp Camp RV sites between the coastal forest and the dunes" cover /></Parallax></ClipReveal>
          <motion.div className="explore__round" style={{ rotate: spin }}>
            <Img k={home.explore.images[1]} alt="Aerial view of the community fire pit circle with benches" />
          </motion.div>
        </div>
        <div className="explore__copy">
          <SplitText as="h2" className="display" text={home.explore.title} />
          {home.explore.paragraphs.map((t, i) => <Reveal as="p" key={i} delay={0.1 * i} className="lead">{t}</Reveal>)}
          <Reveal delay={0.25}><BookButton>{home.book}</BookButton></Reveal>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [dist, setDist] = useState(0);
  const items = home.gallery.map((k, i) => ({ k, alt: ['Community fire pit from above', 'Aerial view of the RV sites', 'Lamp and whale painting inside the clubhouse', 'Outdoor community kitchen', 'The clubhouse at dusk', 'Guitar leaning on the office sign'][i] }));
  const [lightbox, openAt] = useLightbox(items);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      setDist(window.innerWidth >= 900 && t ? Math.max(0, t.scrollWidth - window.innerWidth + 64) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className={`hgallery ${dist ? 'is-pinned' : ''}`} ref={sectionRef} style={dist ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="hgallery__sticky">
        <div className="container hgallery__head">
          <SplitText as="h2" className="display" text={home.galleryTitle} />
          <motion.div className="hgallery__bar" aria-hidden="true"><motion.span style={{ scaleX: bar }} /></motion.div>
        </div>
        <motion.div className="hgallery__track" ref={trackRef} style={dist ? { x } : undefined}>
          {items.map((it, i) => (
            <button key={it.k} className={`hgallery__item hgallery__item--${i % 3}`} onClick={() => openAt(i)} aria-label={`Open photo: ${it.alt}`}>
              <Img k={it.k} alt={it.alt} cover sizes="(max-width: 900px) 80vw, 40vw" />
              <span className="hgallery__zoom"><Expand size={18} /></span>
            </button>
          ))}
        </motion.div>
      </div>
      {lightbox}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Explore />

      <section className="section section--sand amenities-home">
        <Wave className="wave--top" flip />
        <div className="container">
          <SplitText as="h2" className="display center" text={home.amenitiesTitle} />
          <AmenityGrid items={home.amenities} />
        </div>
        <Marquee words={home.amenities.map((a) => a.title)} />
      </section>

      <section className="section section--navy">
        <div className="container">
          <Rating variant="home" aside={<MapEmbed zoom={9} />} />
        </div>
      </section>

      <Gallery />

      <section className="section testimonials">
        <div className="container testimonials__grid">
          <div>
            <SplitText as="h2" className="display" text={home.testimonialsTitle} />
            <Reveal as="p" className="eyebrow-text">{home.testimonialsSub}</Reveal>
            <Testimonials items={home.testimonials} />
          </div>
          <Reveal className="share-card" delay={0.15}>
            <div className="share-card__qr"><Img k={home.qr} alt="QR code to share your review of The Lamp Camp" sizes="240px" /></div>
            <p>{home.share}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
