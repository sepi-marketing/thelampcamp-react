import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Paperclip, Send } from 'lucide-react';
import { host } from '../data/content.js';
import countries from '../data/countries.json';
import PageHero from '../components/PageHero.jsx';
import { Field, FormSuccess } from '../components/Bits.jsx';
import { Reveal, ease } from '../components/Motion.jsx';
import { endpoints, submitForm } from '../lib/forms.js';
import { scrollToId } from '../lib/lenis.js';

const flat = (fields) => fields.flatMap((f) => (f.group ? f.fields : [f]));
const today = () => new Date().toISOString().slice(0, 10);

function Input({ f, value, onChange, file, onFile }) {
  const cls = f.wide ? 'span-2' : '';
  if (f.type === 'yesno') {
    return (
      <fieldset className={`yesno ${cls}`}>
        <legend>{f.label}{f.required && <span aria-hidden="true"> *</span>}</legend>
        {['Yes', 'No'].map((o) => (
          <label key={o} className={value === o ? 'is-on' : ''}>
            <input type="radio" name={f.name} value={o} checked={value === o} onChange={() => onChange(o)} required={f.required} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
    );
  }
  if (f.type === 'file') {
    return (
      <label className={`filedrop ${file ? 'has-file' : ''} ${cls}`}>
        <input type="file" name={f.name} accept=".pdf,.doc,.docx,.rtf,.txt,.odt" onChange={(e) => onFile(e.target.files[0] || null)} required={f.required && !!endpoints.host} />
        <Paperclip size={18} />
        <span><strong>{f.label}{f.required && ' *'}</strong><em>{file ? file.name : 'PDF or Word document'}</em></span>
      </label>
    );
  }
  if (f.type === 'country') {
    return (
      <Field className={cls} type="select" label={f.label} name={f.name} value={value} onChange={(e) => onChange(e.target.value)} required={f.required} autoComplete={f.autoComplete}>
        <option value="">--- Select country ---</option>
        {countries.map((c) => <option key={c} value={c}>{c}</option>)}
      </Field>
    );
  }
  return (
    <Field className={cls} type={f.type || 'text'} label={f.label} name={f.name} value={value} onChange={(e) => onChange(e.target.value)}
      required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} />
  );
}

export default function HostOpportunities() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [values, setValues] = useState({ 'Date of Application': today() });
  const [files, setFiles] = useState({ resume: null, cover_letter: null });
  const [state, setState] = useState({ status: 'idle' });
  const formRef = useRef(null);
  const steps = host.steps;
  const last = step === steps.length - 1;
  const total = useMemo(() => steps.reduce((n, s) => n + flat(s.fields).length, 0), [steps]);
  const filled = Object.values(values).filter(Boolean).length + Object.values(files).filter(Boolean).length;

  const set = (name) => (v) => setValues((s) => ({ ...s, [name]: v }));
  const go = (d) => {
    if (d > 0 && !formRef.current.reportValidity()) return;
    setDir(d);
    setStep((s) => s + d);
    scrollToId('application', -120);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!last) return go(1);
    setState({ status: 'sending' });
    try {
      const r = await submitForm({ endpoint: endpoints.host, subject: `Host application — ${values['Full Name'] || ''}`, data: values, files: endpoints.host ? files : null });
      setState({ status: 'done', via: r.via });
    } catch (err) { setState({ status: 'error', error: err.message }); }
  };

  const t = host.text;
  return (
    <>
      <PageHero title={host.title} image="2023/01/Gallery-6-1.jpg" alt="Guitar leaning on the camp office sign" crumb="About Us" />
      <section className="section">
        <div className="container narrow">
          <Reveal as="p" className="lead lead--xl">{t.before}<a href={`mailto:${t.email}`}>{t.email}</a>{t.after}</Reveal>
        </div>
      </section>

      <section className="section section--sand" id="application">
        <div className="container appform">
          <ol className="appform__steps" aria-label="Application steps">
            {steps.map((s, i) => (
              <li key={s.title} className={`${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`}>
                <span className="appform__dot">{i < step ? <Check size={14} /> : i + 1}</span>
                <span className="appform__stepname">{s.title}</span>
              </li>
            ))}
          </ol>
          <div className="appform__meter" aria-hidden="true"><motion.span animate={{ scaleX: Math.min(1, filled / total) }} transition={{ duration: 0.6, ease }} /></div>

          <div className="card appform__card">
            {state.status === 'done' ? <FormSuccess via={state.via} /> : (
              <form ref={formRef} onSubmit={onSubmit} noValidate={false}>
                {/* Every section stays in the HTML (all original headings/labels); only the current one is shown.
                    Hidden sections are disabled so the browser only validates the step on screen. */}
                {steps.map((s, si) => (
                  <motion.fieldset key={s.title} className="appform__step" hidden={si !== step} disabled={si !== step}
                    initial={false} animate={si === step ? { opacity: 1, x: 0 } : { opacity: 0, x: dir * 50 }} transition={{ duration: 0.45, ease }}>
                    <div className="appform__title"><span aria-hidden="true">{String(si + 1).padStart(2, '0')}</span><h3>{s.title}</h3></div>
                    <div className="appform__grid">
                      {s.fields.map((f) => f.group ? (
                        <fieldset key={f.group} className="span-2 appform__group">
                          <legend>{f.group}{f.required && <span aria-hidden="true"> *</span>}</legend>
                          <div className="appform__grid">
                            {f.fields.map((g) => <Input key={g.name} f={g} value={values[g.name] || ''} onChange={set(g.name)} />)}
                          </div>
                        </fieldset>
                      ) : (
                        <Input key={f.name} f={f} value={values[f.name] || ''} onChange={set(f.name)} file={files[f.name]} onFile={(file) => setFiles((s) => ({ ...s, [f.name]: file }))} />
                      ))}
                    </div>
                    {si === 1 && !endpoints.host && (
                      <p className="note">Your email app will open with this application filled in — please attach your résumé and cover letter there before sending.</p>
                    )}
                  </motion.fieldset>
                ))}
                {state.status === 'error' && <p className="form-error" role="alert">{state.error}</p>}
                <div className="appform__nav">
                  {step > 0 && <button type="button" className="btn btn--ghost" onClick={() => go(-1)}><ArrowLeft size={16} /> Back</button>}
                  <button type="submit" className="btn btn--navy" disabled={state.status === 'sending'}>
                    {last ? <>{state.status === 'sending' ? 'Sending…' : host.submit} <Send size={16} /></> : <>Next <ArrowRight size={16} /></>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
