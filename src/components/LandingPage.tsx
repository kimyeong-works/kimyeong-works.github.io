import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  ABOUT_COLUMNS,
  PORTFOLIO_EMAIL,
  PROJECT_SUMMARIES,
  type ViewId,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LandingPageProps {
  onSelectProject: (projectId: Exclude<ViewId, 'home'>) => void;
  onScrollToTop: () => void;
}

export function LandingPage({ onSelectProject, onScrollToTop }: LandingPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main>
      {/* BEGIN: Hero Section */}
      <section
        id="home"
        className="hero-orange-wash relative w-full flex flex-col items-center justify-center text-black px-6 overflow-hidden h-screen max-h-[880px] min-h-[600px]"
      >
        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.2em] font-display uppercase mb-3 text-[#1A1A1A] text-balance">
            KIM YEONG
          </h1>
          <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#4A4A4A]">
            PROJECTS &amp; EXPERIENCE
          </p>
        </div>
      </section>

      {/* BEGIN: Works Section */}
      <section
        id="works"
        className="scroll-mt-16 md:scroll-mt-20 py-24 px-6 md:px-12 bg-white pb-[125px]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-black pb-6 mb-10">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-black flex items-baseline">
                WORKS
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-3 md:w-3.5 md:h-3.5 bg-[#FF750F] rounded-full ml-1"
                />
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {PROJECT_SUMMARIES.map((project) => (
              <article key={project.id} className="group">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF750F] rounded-md cursor-pointer"
                >
                  <div className="aspect-video rounded-md overflow-hidden bg-neutral-100 mb-4 relative shadow-sm group-hover:shadow-md transition-all border border-black/5">
                    <ResilientImage
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.description}
                      className={`w-full h-full object-cover ${project.objectPositionClass || 'object-center'} group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ↗
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base md:text-lg font-bold text-black group-hover:text-[#FF750F] transition-colors">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-[#888888] tabular-nums whitespace-nowrap shrink-0">
                        {project.period}
                      </span>
                    </div>
                    <p
                      className="text-sm text-[#444444] leading-relaxed mt-1.5"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      {project.description}
                    </p>
                    <div className="text-xs text-[#777777] font-medium mt-4 pt-3 border-t border-black/10 flex items-center justify-between">
                      <span>{project.rolesLine}</span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BEGIN: About Section */}
      <section
        id="about"
        className="scroll-mt-16 md:scroll-mt-20 pt-24 md:pt-32 pb-[110px] px-6 md:px-12 bg-[#F7F6F2]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-black pb-6 mb-10">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-black flex items-baseline">
                ABOUT
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-3 md:w-3.5 md:h-3.5 bg-[#FF750F] rounded-full ml-1"
                />
              </h2>
            </div>
          </div>

          <div className="mb-12 md:mb-16">
            <div className="max-w-3xl pr-0">
              <h3
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-black tracking-tight leading-[1.25] lg:whitespace-nowrap text-balance"
                style={{ wordBreak: 'keep-all' }}
              >
                사람에 대한 관심을 서비스 기획으로
              </h3>
              <p
                className="text-base md:text-lg text-[#404040] leading-relaxed max-w-3xl font-normal mt-4"
                style={{ wordBreak: 'keep-all' }}
              >
                디자인을 시작으로 콘텐츠 제작과 서비스 운영 지원을 경험했습니다.
                <br />
                현재는 사람들이 무엇을 원하고 왜 선택하는지 살피며 서비스 기획에 집중하고 있습니다.
              </p>
            </div>
          </div>

          <div className="border-t border-black/20 pt-8 md:pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {ABOUT_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-black mb-6 md:mb-7">
                  {col.heading}
                </h4>
                <div className="space-y-6">
                  {col.items.map((item) => (
                    <div key={item.title}>
                      <div className="font-bold text-black text-sm md:text-base mb-1">
                        {item.title}
                      </div>
                      <p className="text-xs md:text-sm text-[#555555] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEGIN: Contact / Unified Vibrant Orange Footer */}
      <div className="bg-[#FA8C48]">
        <section id="contact" className="scroll-mt-16 md:scroll-mt-20 py-24 px-6 md:px-12 text-[#1A1A1A]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-medium font-serif italic tracking-tight text-[#1A1A1A] leading-tight">
                Let’s Work Together.
              </h2>
            </div>

            <div className="flex flex-col items-start md:items-end md:pb-2">
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${PORTFOLIO_EMAIL}`}
                  className="text-xl md:text-2xl font-medium tracking-tight text-[#1A1A1A] hover:text-black hover:border-black transition-colors border-b border-black/30 pb-1 flex items-center gap-1 group"
                >
                  <span>{PORTFOLIO_EMAIL}</span>
                  <span
                    aria-hidden="true"
                    className="text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  >
                    ↗
                  </span>
                </a>
                <div className="relative flex items-center pb-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="이메일 복사"
                    className="group/copy relative inline-flex items-center justify-center p-1 text-[#1A1A1A] hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] rounded-sm"
                  >
                    {copied ? (
                      <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-[18px] h-[18px]" aria-hidden="true" />
                    )}
                    <span
                      role="status"
                      aria-live="polite"
                      className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded bg-[#1A1A1A] text-white text-[11px] font-medium leading-none whitespace-nowrap shadow-sm transition-opacity duration-150 ${
                        copied
                          ? 'opacity-100'
                          : 'opacity-0 group-hover/copy:opacity-100 group-focus-visible/copy:opacity-100'
                      }`}
                    >
                      {copied ? '복사 완료' : '이메일 복사'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="relative z-10 w-full text-[11px] py-6 px-6 md:px-12 border-t border-black/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 font-medium text-[#1A1A1A]">
            <p className="tracking-wider">© 2026 KIM YEONG</p>
            <button
              type="button"
              onClick={onScrollToTop}
              className="tracking-wider uppercase text-[#1A1A1A] hover:text-black transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </footer>
      </div>
    </main>
  );
}
