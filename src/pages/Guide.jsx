import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Car, Clock, Dog, Flame, Moon, Music, Phone, Tent, Waves, AlertTriangle } from 'lucide-react';
import { guide } from '../data/content.js';
import { contact } from '../data/site.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import Rich from '../components/Rich.jsx';
import { ClipReveal, Parallax, Reveal, ease } from '../components/Motion.jsx';
import { scrollToId } from '../lib/lenis.js';

const icons = { clock: Clock, calendar: Calendar, tent: Tent, dog: Dog, car: Car, moon: Moon, music: Music, waves: Waves, flame: Flame };
const alts = {
  'guide-to-the-lamp-camp-6-1.jpg': 'Guitar resting against the camp office sign',
  'guide-to-the-lamp-camp-7-1.jpg': 'Potted herbs on a patterned rug at a campsite',
  'guide-to-the-lamp-camp-8-1.jpg': 'The Lamp Camp clubhouse',
  'guide-to-the-lamp-camp-9-1.jpg': 'Camper relaxing in the doorway of a vintage trailer',
  'guide-to-the-lamp-camp-10-1.jpg': 'Small travel trailer and car at a campsite',
  'guide-to-the-lamp-camp-11-1.jpg': 'Driftwood and footprints on the beach at sunset',
  'guide-to-the-lamp-camp-12-1.jpg': 'Campers playing guitar together',
  'guide-to-the-lamp-camp-13-1.jpg': 'Person walking on the wide sandy beach',
  'guide-to-the-lamp-camp-14-1.jpg': 'Campers around the fire pit in the evening',
};
const altFor = (k) => alts[k.split('/').pop()] || '';

function Block({ b }) {
  if (b.ul) return <ul className="ticks">{b.ul.map((li, i) => <li key={i}><Rich text={li} /></li>)}</ul>;
  return <p><Rich text={b.p} /></p>;
}

export default function Guide() {
  const [active, setActive] = useState(guide.sections[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    guide.sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHero title={guide.title} image="2023/01/guide-to-the-lamp-camp-14-1.jpg" alt={altFor('guide-to-the-lamp-camp-14-1.jpg')} crumb="The Campground" />
      <section className="section">
        <div className="container guide-intro">
          {guide.intro.map((t, i) => (
            <Reveal as="p" key={i} delay={i * 0.08} className={i === 0 ? 'lead lead--xl' : 'lead'}>
              {i === 2 ? <>{t.replace(contact.phone + '.', '')}<a href={contact.phoneHref}>{contact.phone}</a>.</> : t}
            </Reveal>
          ))}
          <Reveal delay={0.2}><a className="btn btn--navy" href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a></Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container guide">
          <aside className="guide__toc" aria-label="On this page">
            <ol>
              {guide.sections.map((s, i) => {
                const I = icons[s.icon];
                return (
                  <li key={s.id} className={active === s.id ? 'is-active' : ''}>
                    <a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); scrollToId(s.id); }}>
                      <span className="guide__tocnum">{String(i + 1).padStart(2, '0')}</span><I size={16} /><span>{s.title.toLowerCase()}</span>
                    </a>
                    {active === s.id && <motion.span layoutId="tocpill" className="guide__tocpill" transition={{ duration: 0.5, ease }} />}
                  </li>
                );
              })}
            </ol>
          </aside>
          <div className="guide__body">
            {guide.sections.map((s, i) => {
              const I = icons[s.icon];
              return (
                <article key={s.id} id={s.id} className={`guide-sec ${s.warning ? 'guide-sec--warn' : ''}`}>
                  <Reveal className="guide-sec__head">
                    <span className="guide-sec__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="guide-sec__icon">{s.warning ? <AlertTriangle size={22} /> : <I size={22} />}</span>
                    <h2 className="guide-sec__title">{s.title}</h2>
                  </Reveal>
                  <Reveal className="guide-sec__text" delay={0.08}>{s.blocks.map((b, j) => <Block key={j} b={b} />)}</Reveal>
                  {s.images && (
                    <div className={`guide-sec__imgs guide-sec__imgs--${s.images.length}`}>
                      {s.images.map((k, j) => (
                        <ClipReveal key={k} className="guide-sec__img" delay={j * 0.12} from={j ? 'right' : 'bottom'}>
                          <Parallax speed={0.07}><Img k={k} alt={altFor(k)} cover /></Parallax>
                        </ClipReveal>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
