import React from 'react';
import { partners } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import Rich from '../components/Rich.jsx';
import { ClipReveal, Parallax, Reveal, SplitText } from '../components/Motion.jsx';

const alts = ['Camper van parked on a bluff above the ocean', 'Indoor tennis and pickleball courts'];

export default function Partners() {
  return (
    <>
      <PageHero title={partners.title} image="2023/01/partners-1.jpg" alt={alts[0]} crumb="And Beyond" />
      {partners.sections.map((s, i) => (
        <section key={s.title} className={`section ${i % 2 ? 'section--sand' : ''}`}>
          <div className={`container split-row ${i % 2 ? 'split-row--rev' : ''}`}>
            <ClipReveal className="split-row__media" from={i % 2 ? 'right' : 'left'}>
              <Parallax speed={0.08}><Img k={s.image} alt={alts[i]} cover /></Parallax>
            </ClipReveal>
            <div className="split-row__copy">
              <span className="index-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <SplitText as="h2" className="display" text={s.title} />
              {s.paragraphs.map((t, j) => <Reveal as="p" key={j} delay={j * 0.08} className={j ? '' : 'lead'}><Rich text={t} /></Reveal>)}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
