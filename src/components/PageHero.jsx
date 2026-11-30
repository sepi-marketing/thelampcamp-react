import React, { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import Img from './Img.jsx';
import { SplitText, ease } from './Motion.jsx';

// Inner-page hero: parallax photo seen through the brand's diagonal "pill" stripes, title reveal, breadcrumb.
export default function PageHero({ title, as = 'h2', image, alt = '', crumb, eyebrow, children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section className="page-hero" ref={ref}>
      {image && (
        <motion.div className="page-hero__media" style={{ y, scale }}>
          <Img k={image} alt={alt} eager cover sizes="100vw" />
        </motion.div>
      )}
      <div className="page-hero__shade" />
      <div className="page-hero__pills" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.12 }} />
        ))}
      </div>
      <motion.div className="container page-hero__content" style={{ opacity: fade }}>
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.2 }}>
          <Link to="/">Home</Link><ChevronRight size={14} />{crumb && <><span>{crumb}</span><ChevronRight size={14} /></>}<span aria-current="page">{eyebrow || title}</span>
        </motion.nav>
        <SplitText as={as} className="page-hero__title" text={title} immediate delay={0.25} />
        {children}
      </motion.div>
    </section>
  );
}
