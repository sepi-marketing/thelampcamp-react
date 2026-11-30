import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, Expand } from 'lucide-react';
import { siteMap } from '../data/content.js';
import PageHero from '../components/PageHero.jsx';
import Img from '../components/Img.jsx';
import { Reveal } from '../components/Motion.jsx';
import { useLightbox } from '../components/Lightbox.jsx';

const ALT = 'The Lamp Camp campground map showing RV, forest and dune sites, the clubhouse, kitchens and the dune path to the beach';

// Campground map with zoom + drag-to-pan, plus full-screen view.
export default function SiteMap() {
  const [zoom, setZoom] = useState(1);
  const frame = useRef(null);
  const [lightbox, openAt] = useLightbox([{ k: siteMap.image, alt: ALT }]);
  return (
    <>
      <PageHero title={siteMap.title} image="2023/01/Gallery-2-1.jpg" alt="Aerial view of the campground" crumb="The Campground" />
      <section className="section">
        <div className="container">
          <Reveal className="mapviewer">
            <div className="mapviewer__frame" ref={frame}>
              <motion.div className="mapviewer__img" animate={{ scale: zoom }} transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                drag={zoom > 1} dragConstraints={frame} dragElastic={0.1} style={{ cursor: zoom > 1 ? 'grab' : 'zoom-in' }}
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}>
                <Img k={siteMap.image} alt={ALT} sizes="100vw" draggable={false} />
              </motion.div>
            </div>
            <div className="mapviewer__tools">
              <button onClick={() => setZoom((z) => Math.max(1, z - 0.5))} aria-label="Zoom out" disabled={zoom <= 1}><Minus size={18} /></button>
              <span>{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom((z) => Math.min(3, z + 0.5))} aria-label="Zoom in" disabled={zoom >= 3}><Plus size={18} /></button>
              <button onClick={() => openAt(0)} aria-label="View full screen"><Expand size={18} /></button>
            </div>
          </Reveal>
        </div>
        {lightbox}
      </section>
    </>
  );
}
