import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { visit } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import Rich, { plain } from '../components/Rich.jsx';
import { ClipReveal, Parallax, Reveal, SplitText, Stagger, StaggerItem, ease } from '../components/Motion.jsx';
import { scrollToId } from '../lib/lenis.js';

const chips = [...visit.sections.map((s) => ({ id: s.id, label: s.title })), { id: 'events', label: visit.events.title }];

function Card({ c, logo }) {
  return (
    <StaggerItem as="article" className={`place ${logo ? 'place--logo' : ''}`}>
      <div className="place__img"><Img k={c.img} alt={plain(c.title)} cover={!logo} sizes="(max-width: 760px) 100vw, 25vw" /></div>
      <div className="place__body">
        <h2 className="place__title"><Rich text={c.title} /></h2>
        <p><Rich text={c.text} /></p>
      </div>
    </StaggerItem>
  );
}

function Feature({ s }) {
  return (
    <div className="feature">
      <div className="feature__imgs">
        {s.images.map((k, i) => (
          <ClipReveal key={k} className={`feature__img feature__img--${i}`} delay={i * 0.15} from={i ? 'right' : 'bottom'}>
            <Parallax speed={0.06}><Img k={k} alt={`${plain(s.title)} photo ${i + 1}`} cover /></Parallax>
          </ClipReveal>
        ))}
      </div>
      <div className="feature__copy">
        <SplitText as="h2" className="display" text={s.title} />
        <Reveal as="p" className="lead lead--xl"><Rich text={s.text} /></Reveal>
      </div>
    </div>
  );
}

export default function VisitLongBeach() {
  const [active, setActive] = useState(chips[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    chips.forEach((c) => { const el = document.getElementById(c.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHero title={visit.title} image="2023/01/biking-1.jpg" alt="Bicycle on a trail at golden hour" crumb="And Beyond" eyebrow="Visit Long Beach" />
      <section className="section">
        <div className="container narrow">
          {visit.intro.map((t, i) => <Reveal as="p" key={i} delay={i * 0.08} className={i === 0 ? 'lead lead--xl' : 'lead'}>{t}</Reveal>)}
        </div>
      </section>

      <nav className="chips" aria-label="Sections on this page">
        <div className="container chips__inner">
          {chips.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={active === c.id ? 'is-active' : ''} onClick={(e) => { e.preventDefault(); scrollToId(c.id, -140); }}>
              {active === c.id && <motion.span layoutId="chip" className="chips__pill" transition={{ duration: 0.45, ease }} />}
              <span className="chips__label">{c.label.toLowerCase()}</span>
            </a>
          ))}
        </div>
      </nav>

      {visit.sections.map((s, i) => (
        <section key={s.id} id={s.id} className={`section visit-sec ${i % 2 ? 'section--sand' : ''}`}>
          <div className="container">
            {s.feature ? <Feature s={s} /> : (
              <>
                <div className="visit-sec__head">
                  <SplitText as="h2" className="display" text={s.title} />
                  <div className="visit-sec__sub">
                    <h2 className="eyebrow">{s.eyebrow}</h2>
                    <Reveal as="p" className="muted">{s.sub}</Reveal>
                  </div>
                </div>
                <Stagger className={`places places--${s.cards.length}`} gap={0.1}>
                  {s.cards.map((c) => <Card key={c.title} c={c} logo={s.logos} />)}
                </Stagger>
              </>
            )}
          </div>
        </section>
      ))}

      <section id="events" className="section section--navy events">
        <div className="container events__grid">
          <div>
            <SplitText as="h2" className="display" text={visit.events.title} />
            <Reveal as="p" className="lead">{visit.events.intro}</Reveal>
            <Stagger as="ul" className="events__list" gap={0.07}>
              {visit.events.list.map((e) => (
                <StaggerItem as="li" key={e.label}>
                  <a href={e.href} target="_blank" rel="noopener">{e.label}<ArrowUpRight size={18} /></a>{e.after}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="events__imgs">
            <ClipReveal className="events__img events__img--0"><Img k={visit.events.images[0]} alt="Chef cooking at a local festival" cover /></ClipReveal>
            <ClipReveal className="events__img events__img--1" delay={0.15} from="right"><Img k={visit.events.images[1]} alt="Bagpipe band marching in a parade" cover /></ClipReveal>
          </div>
        </div>
      </section>
    </>
  );
}
