import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { BOOKING_URL, contact } from '../data/site.js';
import { amenityIcons } from '../data/content.js';
import { AmenityIcon } from './Icons.jsx';
import { Stagger, StaggerItem, ease } from './Motion.jsx';

export function BookButton({ children = 'Book Now', className = '', size = '' }) {
  return <a className={`btn btn--sand ${size} ${className}`} href={BOOKING_URL} target="_blank" rel="noopener">{children} <ArrowUpRight size={18} /></a>;
}

// Google map embed (same query as the original site), loaded only when scrolled near.
export function MapEmbed({ zoom = 9, className = '' }) {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: '400px' });
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&t=m&z=${zoom}&output=embed&iwloc=near`;
  return (
    <div className={`map ${className}`} ref={ref}>
      {near && <iframe src={src} title={contact.mapsQuery} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
    </div>
  );
}

// Grid of amenity cards with the original SVG icons. `items[].heading` keeps original H2 markup.
export function AmenityGrid({ items }) {
  return (
    <Stagger className="amenities-grid" gap={0.07}>
      {items.map((a) => {
        const body = <><strong>{a.title}</strong>{a.detail && <><br />{a.detail}</>}</>;
        return (
          <StaggerItem key={a.title} className="amenity-card">
            <div className="amenity-card__icon"><AmenityIcon k={amenityIcons[a.icon]} /></div>
            {a.heading ? <h2 className="amenity-card__text">{body}</h2> : <p className="amenity-card__text">{body}</p>}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

// Infinite marquee of words (decorative duplicate of on-page text, hidden from screen readers).
export function Marquee({ words, className = '' }) {
  const row = words.map((w, i) => <span key={i}>{w}<i>✦</i></span>);
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">{row}{row}</div>
    </div>
  );
}

// Testimonial slider: autoplay, arrows, dots, drag/swipe.
export function Testimonials({ items }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const go = (d) => { setDir(d); setI((x) => (x + d + items.length) % items.length); };
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 8000);
    return () => clearTimeout(t);
  }, [i, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  const t = items[i];
  return (
    <div className="tslider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Quote className="tslider__mark" size={64} aria-hidden="true" />
      <div className="tslider__stage" aria-live="polite">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure key={i} className="tslider__item" custom={dir}
            initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.55, ease }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
            onDragEnd={(_, info) => { if (info.offset.x < -70) go(1); else if (info.offset.x > 70) go(-1); }}>
            <blockquote>{t.content}</blockquote>
            <figcaption><span className="tslider__avatar" aria-hidden="true">{t.name[0]}</span><span><strong>{t.name}</strong><em>{t.title}</em></span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="tslider__controls">
        <button onClick={() => go(-1)} aria-label="Previous testimonial"><ChevronLeft size={20} /></button>
        <div className="tslider__dots">
          {items.map((_, n) => (
            <button key={n} className={n === i ? 'is-on' : ''} onClick={() => { setDir(n > i ? 1 : -1); setI(n); }} aria-label={`Testimonial ${n + 1}`}>
              {n === i && !paused && <motion.span layoutId="dotfill" className="tslider__progress" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 8, ease: 'linear' }} />}
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next testimonial"><ChevronRight size={20} /></button>
      </div>
      {/* All testimonials stay in the HTML for search engines and no-JS visitors. */}
      <div className="sr-only">{items.map((x, n) => n !== i && <p key={n}>{x.content} — {x.name}, {x.title}</p>)}</div>
    </div>
  );
}

// Floating-label input.
export function Field({ label, name, type = 'text', required, value, onChange, autoComplete, placeholder, className = '', children, ...rest }) {
  const id = `f-${name.replace(/[^a-z0-9]+/gi, '-')}`;
  const common = { id, name, required, value, onChange, autoComplete, placeholder: placeholder || ' ', ...rest };
  return (
    <div className={`field ${type === 'textarea' ? 'field--area' : ''} ${placeholder ? 'has-ph' : ''} ${className}`}>
      {type === 'textarea' ? <textarea rows={5} {...common} /> : type === 'select' ? <select {...common}>{children}</select> : <input type={type} {...common} />}
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    </div>
  );
}

export function FormSuccess({ via, onReset }) {
  return (
    <motion.div className="form-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }} role="status">
      <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.15 }}>
        <CheckCircle2 size={56} />
      </motion.div>
      <p>{via === 'mailto' ? 'Your email app has opened with your message ready — just press send.' : 'Thank you! We received your message and will be in touch soon.'}</p>
      {onReset && <button className="btn btn--ghost" onClick={onReset}>Send another</button>}
    </motion.div>
  );
}
