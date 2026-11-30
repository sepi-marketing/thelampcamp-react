import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { contactPage as c } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import { BookButton, Field, FormSuccess, MapEmbed } from '../components/Bits.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/Motion.jsx';
import { endpoints, submitForm } from '../lib/forms.js';

const infoIcons = { Address: MapPin, Phone, Email: Mail };

export default function Contact() {
  const [data, setData] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState({ status: 'idle' });
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    setState({ status: 'sending' });
    try {
      const r = await submitForm({ endpoint: endpoints.contact, subject: `Website message from ${data.name}`, data: { Name: data.name, Email: data.email, Message: data.message } });
      setState({ status: 'done', via: r.via });
    } catch (err) { setState({ status: 'error', error: err.message }); }
  };

  return (
    <>
      <PageHero title={c.title} image="2023/01/guide-to-the-lamp-camp-13-1.jpg" alt="Person walking on the wide sandy beach" crumb="About Us" eyebrow="Contact Us">
        <motion.h2 className="page-hero__hello" initial={{ opacity: 0, rotate: -8, y: 20 }} animate={{ opacity: 1, rotate: -4, y: 0 }} transition={{ delay: 0.6, type: 'spring', stiffness: 160, damping: 12 }}>{c.hello}</motion.h2>
      </PageHero>
      <section className="section">
        <div className="container contact">
          <div className="contact__left">
            <Reveal as="p" className="lead lead--xl">{c.text}</Reveal>
            <Reveal><BookButton /></Reveal>
            <Stagger className="contact__info" gap={0.08}>
              {c.info.map((i) => {
                const I = infoIcons[i.label];
                const val = i.href ? <a href={i.href}>{i.value}</a> : i.value;
                return (
                  <StaggerItem key={i.label} className="info-card">
                    <span className="info-card__icon"><I size={20} /></span>
                    <p>{i.label}<br />{val}</p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
          <Reveal className="contact__form card" delay={0.1}>
            {state.status === 'done' ? <FormSuccess via={state.via} onReset={() => { setData({ name: '', email: '', message: '' }); setState({ status: 'idle' }); }} /> : (
              <form onSubmit={onSubmit}>
                <Field label={c.form.name} name="name" value={data.name} onChange={set('name')} autoComplete="name" required />
                <Field label={c.form.email} name="email" type="email" value={data.email} onChange={set('email')} autoComplete="email" required />
                <Field label={c.form.message} name="message" type="textarea" value={data.message} onChange={set('message')} required />
                {state.status === 'error' && <p className="form-error" role="alert">{state.error}</p>}
                <button className="btn btn--navy btn--block" type="submit" disabled={state.status === 'sending'}>
                  {state.status === 'sending' ? 'Sending…' : c.form.submit} <Send size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container"><Reveal><MapEmbed zoom={10} className="map--wide" /></Reveal></div>
      </section>
    </>
  );
}
