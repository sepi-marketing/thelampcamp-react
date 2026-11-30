import React, { useState } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BOOKING_URL, contact, footer, nav, social, LOGO } from '../data/site.js';
import { endpoints, submitForm } from '../lib/forms.js';
import { img } from '../lib/media.js';
import { socialIcon, Wave } from './Icons.jsx';
import { SplitText } from './Motion.jsx';
import { useRef } from 'react';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    setState('sending'); setError('');
    try {
      await submitForm({ endpoint: endpoints.newsletter, subject: 'Newsletter subscription — The Lamp Camp', data: { email } });
      setState('done'); setEmail('');
    } catch (err) { setError(err.message); setState('idle'); }
  };
  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <h3 className="footer__h">{footer.newsletter}</h3>
      <div className="newsletter__row">
        <label className="sr-only" htmlFor="nl-email">{footer.newsletterPlaceholder}</label>
        <input id="nl-email" type="email" required placeholder={footer.newsletterPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <button className="btn btn--sand" type="submit" disabled={state === 'sending'}>
          {state === 'done' ? <><Check size={16} /> Thanks!</> : <>{footer.newsletterButton} <Send size={15} /></>}
        </button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const lanternY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const glow = useTransform(scrollYProgress, [0.3, 1], [0.2, 1]);
  return (
    <footer className="site-footer" ref={ref}>
      <Wave className="site-footer__wave" />
      <section className="footer-cta">
        <div className="container footer-cta__inner">
          <motion.div className="footer-cta__lantern" style={{ y: lanternY }} aria-hidden="true">
            <motion.span className="footer-cta__glow" style={{ opacity: glow }} />
            <img src={img(LOGO).png || img(LOGO).src} alt="" width="90" height="130" />
          </motion.div>
          <h2 className="footer-cta__name">{footer.name}</h2>
          <SplitText as="p" className="footer-cta__title" text={footer.cta} />
          <a className="btn btn--sand btn--lg" href={BOOKING_URL} target="_blank" rel="noopener">{footer.ctaButton} <ArrowUpRight size={18} /></a>
        </div>
      </section>
      <div className="container footer__grid">
        <Newsletter />
        <div>
          <h3 className="footer__h">{footer.findUs}</h3>
          <ul className="footer__contact">
            <li><MapPin size={16} /> {contact.address}</li>
            <li><a href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a></li>
          </ul>
          <div className="footer__social">
            {social.map((s) => { const I = socialIcon[s.label]; return <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}><I size={18} /></a>; })}
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {nav.map((item) => (
            <div key={item.label}>
              {item.to ? <Link to={item.to} className="footer__navhead">{item.label}</Link> : <span className="footer__navhead">{item.label}</span>}
              {item.children && <ul>{item.children.map((c) => <li key={c.to}><Link to={c.to}>{c.label}</Link></li>)}</ul>}
            </div>
          ))}
        </nav>
      </div>
      <div className="container footer__bottom">
        <span>{footer.credit}</span>
        <a href={BOOKING_URL} target="_blank" rel="noopener">Book Now <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}
