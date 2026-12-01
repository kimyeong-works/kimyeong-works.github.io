import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ViewId } from '../data/portfolioData';

interface HeaderProps {
  activeView: ViewId;
  onNavigateHomeSection: (sectionId: 'home' | 'works' | 'about' | 'contact') => void;
}

const NAV_ITEMS: Array<{ id: 'home' | 'works' | 'about' | 'contact'; label: string }> = [
  { id: 'home', label: 'HOME' },
  { id: 'works', label: 'WORKS' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
];

export function Header({ activeView, onNavigateHomeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isProjectView = activeView !== 'home';

  const handleLinkClick = (sectionId: 'home' | 'works' | 'about' | 'contact') => {
    setMobileMenuOpen(false);
    onNavigateHomeSection(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-black/5 transition-all duration-300">
      <div className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto h-16 md:h-20 flex items-center justify-between gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display font-bold text-xl tracking-tighter uppercase text-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF750F]"
          >
            KIM YEONG
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center space-x-8 lg:space-x-9 text-xs font-bold tracking-widest text-[#444444]"
          >
            {NAV_ITEMS.map((item) => {
              const isActiveWorks = isProjectView && item.id === 'works';
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`uppercase whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF750F] ${
                    isActiveWorks
                      ? 'text-[#FF750F] font-extrabold'
                      : 'hover:text-black'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 -mr-2 flex items-center justify-center text-[#1A1A1A] hover:text-black rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#FF750F]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-black/10 px-6 py-4 flex flex-col gap-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActiveWorks = isProjectView && item.id === 'works';
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`py-2 text-xs font-bold tracking-widest uppercase transition-colors ${
                  isActiveWorks ? 'text-[#FF750F]' : 'text-[#333333] hover:text-black'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
