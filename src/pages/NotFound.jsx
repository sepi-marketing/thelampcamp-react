import React from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { img } from '../lib/media.js';
import { LOGO_NAVY } from '../data/site.js';
import { Reveal } from '../components/Motion.jsx';

export default function NotFound() {
  return (
    <section className="section notfound">
      <Reveal className="container narrow center">
        <img className="notfound__lamp" src={img(LOGO_NAVY).png} alt="" width="110" height="110" />
        <h1 className="display">Lost in the dunes</h1>
        <p className="lead">We couldn’t find that page. Let the lantern guide you back to camp.</p>
        <Link className="btn btn--navy" to="/"><ArrowLeft size={16} /> Back to The Lamp Camp</Link>
      </Reveal>
    </section>
  );
}
