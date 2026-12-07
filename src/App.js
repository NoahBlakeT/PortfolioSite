import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Lightbox from './components/Lightbox/Lightbox';
import SkipLink from './components/SkipLink/SkipLink';
import HomePage from './pages/HomePage/HomePage';
import WorkPage from './pages/WorkPage/WorkPage';

const App = () => {
  const [lightbox, setLightbox] = useState(null);
  const previousEntry = useRef(null);
  const positions = useRef(new Map());
  const { pathname, hash, state, key } = useLocation();
  const navigationType = useNavigationType();
  const startAtTop = state?.startAtTop === true;

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const storageKey = 'portfolio-scroll-positions';
    const navigation = performance.getEntriesByType('navigation')[0];
    try {
      if (navigation?.type === 'reload' || navigation?.type === 'back_forward') {
        positions.current = new Map(JSON.parse(sessionStorage.getItem(storageKey)));
      }
    } catch {
      // In-memory restoration still works when browser storage is unavailable.
    }
    const saveBeforeLeaving = () => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(Array.from(positions.current)));
      } catch {
        // Storage can be disabled or full.
      }
    };
    window.addEventListener('pagehide', saveBeforeLeaving);
    return () => {
      window.removeEventListener('pagehide', saveBeforeLeaving);
      window.history.scrollRestoration = original;
    };
  }, []);

  useLayoutEffect(() => {
    document.title = pathname === '/work' ? 'Work | Noah Blake' : 'Noah Blake | Interaction Design';
    setLightbox(null);
    const section = hash && document.getElementById(hash.slice(1));
    const main = document.getElementById('main');
    const saved = navigationType === 'POP' && positions.current.get(key);
    const switchingProject = pathname === '/work' && hash && previousEntry.current?.pathname === pathname;

    const entryChanged = previousEntry.current?.key !== key;

    if (entryChanged && saved) {
      const target = document.getElementById(saved.focusId) || section || main;
      target?.focus({ preventScroll: true });
      window.scrollTo(0, saved.y);
    } else if (entryChanged && !switchingProject) {
      const target = (startAtTop ? null : section) || main;
      if (previousEntry.current !== null) target?.focus({ preventScroll: true });
      if (target === main) window.scrollTo(0, 0);
      else target?.scrollIntoView();
    }
    previousEntry.current = { pathname, key };

    // Record the outgoing entry while its content still has its original height.
    const position = { y: window.scrollY, focusId: saved?.focusId || '' };
    positions.current.set(key, position);
    const recordScroll = () => { position.y = window.scrollY; };
    const recordClick = (event) => {
      recordScroll();
      position.focusId = event.target.closest('a, button')?.id || '';
    };
    window.addEventListener('scroll', recordScroll, { passive: true });
    document.addEventListener('click', recordClick, true);
    return () => {
      window.removeEventListener('scroll', recordScroll);
      document.removeEventListener('click', recordClick, true);
    };
  }, [pathname, hash, key, navigationType, startAtTop]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Leave content already in view still, including after following a direct link.
    const targets = Array.from(document.querySelectorAll('main [data-scroll-reveal]:not(.has-entered)'))
      .filter((target) => target.getBoundingClientRect().top >= window.innerHeight);
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target, boundingClientRect } of entries) {
        if (!isIntersecting) continue;

        target.classList.add('has-entered');
        if (boundingClientRect.top >= window.innerHeight * 0.65) {
          target.classList.add('enter-from-below');
        }
        observer.unobserve(target);
      }
    });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname, hash]);

  return (
    <>
      <div className="site-atmosphere" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <SkipLink />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={
          <WorkPage onOpenLightbox={(item, trigger) => setLightbox({ item, trigger })} />
        } />
        <Route path="*" element={
          <main className="section" id="main" tabIndex={-1}>
            <div className="container">
              <h1>Page not found</h1>
              <Link className="btn primary" to="/">Back to home</Link>
            </div>
          </main>
        } />
      </Routes>
      <Footer />
      {lightbox && <Lightbox {...lightbox} onClose={() => setLightbox(null)} />}
    </>
  );
};

export default App;
