import React from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { amenities } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import Rich from '../components/Rich.jsx';
import { AmenityGrid, BookButton } from '../components/Bits.jsx';
import { Reveal, SplitText, Stagger, StaggerItem, ease } from '../components/Motion.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { Wave } from '../components/Icons.jsx';

const galleryAlts = ['Community fire pit from above', 'Aerial view of the RV sites', 'Lamp and whale painting inside the clubhouse', 'Outdoor community kitchen', 'The clubhouse at dusk', 'Guitar leaning on the office sign'];

// The original animated headline: zig-zag underline drawn under "the Lamp Camp", looping.
function AnimatedHeadline() {
  const h = amenities.headline;
  return (
    <h3 className="anim-headline">
      {h.before}
      <span className="anim-headline__hl">
        {h.highlight}
        <svg viewBox="0 0 500 150" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M9.3,127.3c49.3-3,150.7-7.6,199.7-7.4c121.9,0.4,189.9,0.4,282.3,7.2C380.1,129.6,181.2,130.6,70,139 c82.6-2.9,254.2-1,335.9,1.3c-56,1.4-137.2-0.3-197.1,9" fill="none"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: [0, 1, 1, 0] }} viewport={{ once: false, amount: 0.8 }}
            transition={{ duration: 3.2, times: [0, 0.35, 0.85, 1], ease, repeat: Infinity, repeatDelay: 1.5 }} />
        </svg>
      </span>
      {h.after}
    </h3>
  );
}

export default function Amenities() {
  const items = amenities.gallery.map((k, i) => ({ k, alt: galleryAlts[i] }));
  const [lightbox, openAt] = useLightbox(items);
  return (
    <>
      <PageHero title={amenities.title} image="2023/01/Gallery-5-1.jpg" alt="The Lamp Camp clubhouse at dusk" crumb="The Campground" />
      <section className="section">
        <div className="container narrow">
          <Reveal as="p" className="lead lead--xl">{amenities.intro}</Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <Wave className="wave--top" flip />
        <div className="container">
          <SplitText as="h2" className="display center" text={amenities.listTitle} />
          <AmenityGrid items={amenities.items} />
        </div>
      </section>

      <section className="section">
        <div className="container narrow center">
          <Reveal><AnimatedHeadline /></Reveal>
          <Reveal as="p" className="muted" delay={0.1}><Rich text={amenities.faq} /></Reveal>
          <Reveal delay={0.15}><BookButton /></Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Stagger className="mosaic" gap={0.08}>
            {items.map((it, i) => (
              <StaggerItem key={it.k} className={`mosaic__item mosaic__item--${i}`}>
                <button onClick={() => openAt(i)} aria-label={`Open photo: ${it.alt}`}>
                  <Img k={it.k} alt={it.alt} cover sizes="(max-width: 760px) 50vw, 33vw" />
                  <span className="hgallery__zoom"><Expand size={18} /></span>
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        {lightbox}
      </section>
    </>
  );
}
