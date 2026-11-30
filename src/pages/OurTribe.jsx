import React from 'react';
import { Quote } from 'lucide-react';
import { tribe } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import Rating from '../components/Rating.jsx';
import { BookButton } from '../components/Bits.jsx';
import { ClipReveal, Reveal } from '../components/Motion.jsx';

export default function OurTribe() {
  const a = tribe.ambassador;
  return (
    <>
      <PageHero title={tribe.title} image="2023/01/guide-to-the-lamp-camp-12-1.jpg" alt="Campers playing guitar together" crumb="About Us" />
      <section className="section">
        <div className="container narrow center">
          {tribe.paragraphs.map((t) => <Reveal as="p" key={t} className="lead lead--xl">{t}</Reveal>)}
          <Reveal as="p" className="lead" delay={0.1}>{a.before}<a href={a.href}>{a.link}</a>{a.after}</Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <Rating variant="tribe" showPercent={false} aside={<BookButton />} />
        </div>
      </section>

      <section className="section">
        <div className="container tribe-quote">
          <ClipReveal className="tribe-quote__img"><Img k={tribe.testimonial.img} alt="Campers on the beach at night" cover /></ClipReveal>
          <Reveal as="figure" className="tribe-quote__card" delay={0.15}>
            <Quote size={48} aria-hidden="true" />
            <blockquote>{tribe.testimonial.content}</blockquote>
            <figcaption><span className="tslider__avatar" aria-hidden="true">{tribe.testimonial.name[0]}</span><strong>{tribe.testimonial.name}</strong></figcaption>
          </Reveal>
        </div>
      </section>
    </>
  );
}
