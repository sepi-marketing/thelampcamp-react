import { contact } from '../data/site.js';

// On WordPress these forms posted to Elementor Pro Forms / WPForms. On the static site they post to a form
// endpoint (Formspree, Web3Forms, Basin, a serverless function, ...) configured in .env — see .env.example.
// With no endpoint configured, the visitor's email app opens pre-filled to the camp's address instead.
export const endpoints = {
  contact: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  newsletter: import.meta.env.VITE_NEWSLETTER_FORM_ENDPOINT || '',
  host: import.meta.env.VITE_HOST_FORM_ENDPOINT || '',
};

export async function submitForm({ endpoint, subject, data, files }) {
  if (endpoint) {
    let body;
    const headers = { Accept: 'application/json' };
    if (files && Object.values(files).some(Boolean)) {
      body = new FormData();
      body.append('_subject', subject);
      for (const [k, v] of Object.entries(data)) body.append(k, Array.isArray(v) ? v.join(', ') : v);
      for (const [k, f] of Object.entries(files)) if (f) body.append(k, f);
    } else {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify({ _subject: subject, ...data });
    }
    const res = await fetch(endpoint, { method: 'POST', headers, body });
    if (!res.ok) throw new Error(`Something went wrong sending the form. Please call us at ${contact.phone}.`);
    return { via: 'endpoint' };
  }
  const text = Object.entries(data)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
    .join('\n');
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { via: 'mailto' };
}
