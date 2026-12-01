import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { PROJECT_DETAILS, type ViewId } from './data/portfolioData';

type NavIntent =
  | { type: 'initial' }
  | { type: 'detail-top' }
  | { type: 'home-restore'; scrollY: number }
  | { type: 'home-section'; sectionId: 'home' | 'works' | 'about' | 'contact' };

function getViewFromHash(): ViewId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'brand-beacon') return 'brand-beacon';
  if (hash === 'mallang') return 'mallang';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getViewFromHash);
  const homeScrollYRef = useRef<number>(0);
  const pendingIntentRef = useRef<NavIntent>({ type: 'initial' });

  // Prevent browser auto scroll restoration from clashing with SPA view swaps
  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return;
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = prevRestoration;
    };
  }, []);

  // Continuously remember the landing page scroll position while browsing home
  useEffect(() => {
    if (activeView !== 'home') return;
    const handleScroll = () => {
      homeScrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeView]);

  // Synchronize browser Back/Forward (popstate) and manual hash edits (hashchange)
  useEffect(() => {
    const syncFromLocation = (state?: unknown) => {
      const nextView = getViewFromHash();
      if (nextView === 'home') {
        const stateObj =
          state && typeof state === 'object' ? (state as { scrollY?: unknown }) : null;
        const restoredY =
          typeof stateObj?.scrollY === 'number' ? stateObj.scrollY : homeScrollYRef.current;
        pendingIntentRef.current = { type: 'home-restore', scrollY: restoredY };
      } else {
        pendingIntentRef.current = { type: 'detail-top' };
      }
      setActiveView(nextView);
    };

    const handlePopState = (e: PopStateEvent) => {
      syncFromLocation(e.state);
    };

    const handleHashChange = () => {
      syncFromLocation(window.history.state);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Apply scroll target synchronously after React commits the new view
  useLayoutEffect(() => {
    const intent = pendingIntentRef.current;
    pendingIntentRef.current = { type: 'initial' };

    if (intent.type === 'detail-top') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (intent.type === 'home-restore') {
      window.scrollTo({ top: intent.scrollY, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (intent.type === 'home-section') {
      if (intent.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(intent.sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, [activeView]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProject = useCallback(
    (projectId: Exclude<ViewId, 'home'>) => {
      if (activeView === 'home') {
        const currentY = window.scrollY;
        homeScrollYRef.current = currentY;
        window.history.replaceState(
          { ...(window.history.state || {}), view: 'home', scrollY: currentY },
          '',
          window.location.href
        );
      }
      pendingIntentRef.current = { type: 'detail-top' };
      window.history.pushState({ view: projectId }, '', `#${projectId}`);
      setActiveView(projectId);
    },
    [activeView]
  );

  const handleNavigateHomeSection = useCallback(
    (sectionId: 'home' | 'works' | 'about' | 'contact') => {
      if (activeView !== 'home') {
        pendingIntentRef.current = { type: 'home-section', sectionId };
        window.history.pushState({ view: 'home' }, '', `#${sectionId}`);
        setActiveView('home');
      } else {
        window.history.replaceState(
          { ...(window.history.state || {}), view: 'home' },
          '',
          `#${sectionId}`
        );
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [activeView]
  );

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#222222]">
      <Header
        activeView={activeView}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {activeView === 'home' ? (
        <LandingPage
          onSelectProject={handleSelectProject}
          onScrollToTop={scrollToTop}
        />
      ) : (
        <ProjectDetailPage
          project={PROJECT_DETAILS[activeView]}
          onNavigateWorks={() => handleNavigateHomeSection('works')}
          onSelectProject={handleSelectProject}
          onScrollToTop={scrollToTop}
        />
      )}
    </div>
  );
}
