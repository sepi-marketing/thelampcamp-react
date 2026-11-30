import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { rating } from '../data/content.js';
import { CountUp, Reveal, ease } from './Motion.jsx';

// "The Lamp Camp · #1 of 8 · 4.5 ★ · four 100% bars" block (Home + Our Tribe).
export default function Rating({ variant = 'home', showPercent = true, aside }) {
  return (
    <div className="rating">
      <Reveal className="rating__card">
        <h2 className="rating__name">{rating.title}</h2>
        <p className="rating__rank">{rating.rank[variant]}</p>
        <div className="rating__score">
          <h2 className="rating__num"><CountUp value={rating.score} /></h2>
          <div>
            <div className="stars" role="img" aria-label={rating.stars}>
              {[0, 1, 2, 3, 4].map((i) => (
                <span className="stars__star" key={i}>
                  <Star size={26} className="stars__bg" />
                  <motion.span className="stars__fill" initial={{ width: '0%' }} whileInView={{ width: i < 4 ? '100%' : '50%' }}
                    viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 + i * 0.12, ease }}>
                    <Star size={26} fill="currentColor" />
                  </motion.span>
                </span>
              ))}
            </div>
            <span className="sr-only">{rating.stars}</span>
          </div>
        </div>
        <ul className="bars">
          {rating.bars.map((b, i) => (
            <li key={b.title}>
              <span className="bars__title">{b.title}</span>
              <div className="bars__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={100} aria-label={b.title}>
                <motion.div className="bars__fill" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 1.4, delay: 0.15 * i, ease }}>
                  <span className="bars__inner">{b.inner}</span>
                  {showPercent && <span className="bars__pct"><CountUp value="100" suffix="%" /></span>}
                </motion.div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="rating__aside" delay={0.15}>
        <p className="rating__blurb">{rating.blurb[variant]}</p>
        {aside}
      </Reveal>
    </div>
  );
}
