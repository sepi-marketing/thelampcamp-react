import React, { useEffect } from 'react';
import { useLocation, Navigate } from 'react-router';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { findRoute } from './routes.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SmoothScroll, { ScrollProgress } from './components/SmoothScroll.jsx';
import { ease } from './components/Motion.jsx';
import { scrollToTop } from './lib/lenis.js';
import { img } from './lib/media.js';
import { LOGO } from './data/site.js';

import Home from './pages/Home.jsx';
import Guide from './pages/Guide.jsx';
import Amenities from './pages/Amenities.jsx';
import SiteMap from './pages/SiteMap.jsx';
import VisitLongBeach from './pages/VisitLongBeach.jsx';
import Partners from './pages/Partners.jsx';
import Contact from './pages/Contact.jsx';
import OurTribe from './pages/OurTribe.jsx';
import HostOpportunities from './pages/HostOpportunities.jsx';
import NotFound from './pages/NotFound.jsx';

const pages = { home: Home, guide: Guide, amenities: Amenities, sitemap: SiteMap, visit: VisitLongBeach, partners: Partners, contact: Contact, tribe: OurTribe, host: HostOpportunities };

const useIsoLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : useEffect;

function Page({ children }) {
  // With AnimatePresence mode="wait" a page mounts only after the previous one has faded out,
  // so this is the moment to jump back to the top (also when the mobile menu had paused scrolling).
  useIsoLayoutEffect(() => { scrollToTop(true); }, []);
  return (
    <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.25 } }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
      {/* Page-change curtain: a navy panel with the lantern that lifts away. */}
      <motion.div className="curtain" aria-hidden="true" initial={{ y: '0%' }} animate={{ y: '-100%' }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
        <motion.img src={img(LOGO).png} alt="" initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.4 }} />
      </motion.div>
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const route = findRoute(location.pathname);

  useEffect(() => {
    document.title = route?.title || 'Page not found – The Lamp Camp';
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      {/* Our own route table (routes.js) picks the page; the keyed <Page> is the direct child of
          AnimatePresence so the outgoing page can fade out before the next one mounts. */}
      <AnimatePresence mode="wait" initial={false}>
        {route?.page === 'redirect' ? <Navigate key="redirect" to={route.to} replace /> : (
          <Page key={location.pathname}>{route ? React.createElement(pages[route.page]) : <NotFound />}</Page>
        )}
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
