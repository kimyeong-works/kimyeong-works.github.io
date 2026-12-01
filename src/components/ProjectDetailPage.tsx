import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ProjectDetail, ViewId } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailPageProps {
  project: ProjectDetail;
  onNavigateWorks: () => void;
  onSelectProject: (projectId: Exclude<ViewId, 'home'>) => void;
  onScrollToTop: () => void;
}

export function ProjectDetailPage({
  project,
  onNavigateWorks,
  onSelectProject,
  onScrollToTop,
}: ProjectDetailPageProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset slide index when switching projects
  useEffect(() => {
    setCurrentSlideIndex(0);
    setLightboxOpen(false);
  }, [project.id]);

  const totalSlides = project.slides.length;
  const activeSlide = project.slides[currentSlideIndex] || project.slides[0];

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, prevSlide, nextSlide]);

  return (
    <div className="w-full min-h-screen bg-[#FCF9F8] text-[#1A1A1A] relative">
      {/* ================= 00. PROJECT TITLE & HERO ================= */}
      <section className="bg-[#FAF8F5] px-6 md:px-12 pt-28 md:pt-36 pb-8">
        <div className="max-w-4xl mx-auto">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold font-title tracking-[-0.025em] text-black mb-3">
              {project.title}
            </h1>
            <div className="space-y-1.5">
              <p
                className="text-base md:text-lg font-medium text-[#222222] leading-relaxed"
                style={{ wordBreak: 'keep-all' }}
              >
                {project.subtitle}
              </p>
              <p className="text-xs md:text-sm font-normal text-[#777777] leading-relaxed">
                {project.subCaption}
              </p>
            </div>
          </div>

          <div className="border-t border-b border-black/10 py-5 mt-8 mb-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1.5">
              <span className="font-bold text-[#888888] block text-[11px] uppercase tracking-wider">
                기간 / 프로젝트
              </span>
              <p className="text-sm text-[#222222] font-normal leading-relaxed">
                {project.periodAndTeam}
              </p>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#666666] hover:text-black transition-all hover:underline font-medium"
                >
                  <span>{project.githubLabel || 'GitHub'} ↗</span>
                </a>
              )}
            </div>

            <div className="space-y-1.5 md:border-l md:border-black/10 md:pl-6">
              <span className="font-bold text-[#888888] block text-[11px] uppercase tracking-wider">
                담당 역할
              </span>
              <ul className="space-y-1 text-xs text-[#222222] font-normal leading-snug pt-0.5">
                {project.roles.map((role) => (
                  <li key={role}>• {role}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OVERVIEW SECTION ================= */}
      <section className="bg-[#FAF8F5] px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-black tracking-tight">
            OVERVIEW
          </h2>
          <p
            className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
            style={{ wordBreak: 'keep-all' }}
          >
            {project.overview}
          </p>
        </div>
      </section>

      {/* ================= INTERACTIVE SLIDE GALLERY ================= */}
      <section className="w-full" id="project-gallery-section">
        <div className="bg-[#ECE8E1] py-8 md:py-12">
          <div className="max-w-5xl mx-auto flex flex-col gap-5 px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                className="w-full sm:w-auto flex md:inline-flex items-center flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden gap-1.5 p-1.5 md:p-1 bg-white/70 backdrop-blur-sm rounded-lg border border-black/5"
                role="tablist"
                aria-label="프로젝트 화면 슬라이드"
              >
                {project.slides.map((slide, index) => {
                  const isActive = index === currentSlideIndex;
                  return (
                    <button
                      key={slide.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCurrentSlideIndex(index)}
                      className={`min-h-[40px] md:min-h-0 px-3.5 py-2 md:px-3 md:py-1.5 rounded-md text-xs transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'font-bold bg-white text-black shadow-sm'
                          : 'font-medium text-[#666666] hover:text-black hover:bg-white/60'
                      }`}
                    >
                      {slide.title}
                    </button>
                  );
                })}
              </div>

              {project.demoVideoUrl && (
                <a
                  href={project.demoVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[40px] md:min-h-0 px-3.5 py-2 md:px-3 md:py-1.5 rounded-md text-xs font-semibold text-[#555555] bg-white border border-black/10 hover:border-[#FF750F] hover:text-[#FF750F] shadow-sm transition-all whitespace-nowrap shrink-0"
                >
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5 fill-current text-[#FF750F]"
                    viewBox="0 0 24 24"
                  >
                    <polygon points="6,4 20,12 6,20" />
                  </svg>
                  <span>{project.demoVideoLabel || '시연 영상 보기'} ↗</span>
                </a>
              )}
            </div>

            <div className="w-full">
              <div className="relative w-full aspect-video max-h-[620px] flex items-center justify-center bg-white rounded-lg border border-black/10 overflow-hidden shadow-sm group">
                <ResilientImage
                  src={activeSlide.src}
                  alt={`${activeSlide.title} — ${project.title}`}
                  fallbackTitle={`${activeSlide.title} — ${project.title}`}
                  fallbackSubtitle={activeSlide.caption}
                  className={`w-full h-full object-cover ${activeSlide.objectPositionClass || 'object-center'} block transition-opacity duration-200`}
                />

                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2.5 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-10 md:h-10 rounded-full bg-white/95 border border-black/10 text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-2.5 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-10 md:h-10 rounded-full bg-white/95 border border-black/10 text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="확대해서 보기"
                  className="absolute bottom-2.5 right-2.5 md:bottom-3 md:right-3 w-11 h-11 md:w-9 md:h-9 rounded-full bg-white/95 md:bg-white/90 border border-black/10 text-[#333333] flex items-center justify-center shadow-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 hover:bg-white hover:text-black transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 text-xs text-[#555555]">
                <p>
                  <span className="font-bold text-black">{activeSlide.title}</span> —{' '}
                  {activeSlide.caption}
                </p>
                <span className="font-mono text-[#666666] tabular-nums whitespace-nowrap shrink-0">
                  {currentSlideIndex + 1} / {totalSlides}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 01. PROBLEM SECTION ================= */}
      <section className="bg-white px-6 md:px-12 py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-black tracking-tight">
            01. PROBLEM
          </h2>
          <div className="space-y-3">
            <h3
              className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
              style={{ wordBreak: 'keep-all' }}
            >
              {project.problemHeading}
            </h3>
            <p
              className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
              style={{ wordBreak: 'keep-all' }}
            >
              {project.problemBody}
            </p>
          </div>
        </div>
      </section>

      {/* ================= 02. APPROACH SECTION ================= */}
      <section className="bg-[#F8F7F4] px-6 md:px-12 py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-black tracking-tight">
            02. APPROACH
          </h2>

          {project.approachVariant === 'brand-beacon' ? (
            <div className="space-y-10">
              <div className="space-y-3">
                <h3
                  className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
                  style={{ wordBreak: 'keep-all' }}
                >
                  {project.leadApproachHeading}
                </h3>
                <p
                  className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
                  style={{ wordBreak: 'keep-all' }}
                >
                  {project.leadApproachBody}
                </p>

                {project.diagramImage && (
                  <div className="pt-4">
                    <div className="rounded-lg border border-black/5 overflow-hidden bg-white">
                      <ResilientImage
                        src={project.diagramImage}
                        alt={project.diagramAlt || 'CLIP 벡터 비교'}
                        fallbackTitle={project.diagramAlt}
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                )}

                {project.kpis && (
                  <div className="border-t border-b border-black/10 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-left mt-6">
                    {project.kpis.map((kpi) => (
                      <div key={kpi.label}>
                        <div className="text-2xl md:text-3xl font-bold font-display text-black tracking-tight tabular-nums">
                          {kpi.value}
                        </div>
                        <div className="text-xs text-[#666666] mt-0.5">{kpi.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h3
                  className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
                  style={{ wordBreak: 'keep-all' }}
                >
                  {project.middleApproachHeading}
                </h3>
                <p
                  className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
                  style={{ wordBreak: 'keep-all' }}
                >
                  {project.middleApproachBody}
                </p>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3
                    className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    {project.closingApproachHeading}
                  </h3>
                  <p
                    className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    {project.closingApproachBody}
                  </p>
                </div>

                {project.numberedInsights && (
                  <div className="space-y-6 pt-2">
                    {project.numberedInsights.map((item) => (
                      <div key={item.index} className="flex items-start gap-3.5">
                        <span className="font-mono font-bold text-xs sm:text-sm text-[#FF750F] pt-0.5 flex-shrink-0 tabular-nums">
                          {item.index}
                        </span>
                        <div className="space-y-1">
                          <h4 className="text-base sm:text-[17px] font-semibold text-[#1A1A1A] tracking-tight">
                            {item.title}
                          </h4>
                          <p
                            className="text-sm text-[#555555] leading-relaxed font-normal"
                            style={{ wordBreak: 'keep-all' }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {project.approachBlocks?.map((block) => (
                <div key={block.heading} className="space-y-3">
                  <h3
                    className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    {block.heading}
                  </h3>
                  {block.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
                      style={{ wordBreak: 'keep-all' }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= 03. RESULT SECTION ================= */}
      <section className="bg-white px-6 md:px-12 py-14 md:py-24">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-black tracking-tight">
            03. RESULT
          </h2>
          <div className="space-y-3">
            <h3
              className="text-xl md:text-2xl font-bold text-black tracking-tight leading-snug"
              style={{ wordBreak: 'keep-all' }}
            >
              {project.resultHeading}
            </h3>
            <p
              className="text-base md:text-lg text-[#333333] leading-relaxed font-normal"
              style={{ wordBreak: 'keep-all' }}
            >
              {project.resultBody}
            </p>
          </div>
        </div>
      </section>

      {/* ================= UNIFIED PROJECT FOOTER ================= */}
      <footer className="w-full bg-[#FAF8F5]">
        <div className="px-6 md:px-12">
          <div className="max-w-4xl mx-auto py-8 md:py-10 flex items-center justify-between gap-4">
            {project.prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(project.prevProject!.id)}
                className="group inline-flex items-center gap-2 text-sm font-normal text-[#555555] hover:text-black transition-colors cursor-pointer"
              >
                <span aria-hidden="true" className="text-sm font-normal text-[#555555] group-hover:text-black transition-colors">
                  ←
                </span>
                <span className="text-xs tracking-wider uppercase text-[#777777]">
                  PREV :
                </span>
                <span className="font-medium text-[#222222]">
                  {project.prevProject.label}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onNavigateWorks}
                className="group inline-flex items-center gap-2 text-sm font-normal text-[#555555] hover:text-black transition-colors uppercase cursor-pointer"
              >
                <span aria-hidden="true" className="text-sm font-normal text-[#555555] group-hover:text-black transition-colors">
                  ←
                </span>
                <span>WORKS</span>
              </button>
            )}

            {project.nextProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(project.nextProject!.id)}
                className="group inline-flex items-center gap-2 text-sm font-normal text-[#555555] hover:text-black transition-colors cursor-pointer"
              >
                <span className="text-xs tracking-wider uppercase text-[#777777]">
                  NEXT :
                </span>
                <span className="font-medium text-[#222222]">
                  {project.nextProject.label}
                </span>
                <span aria-hidden="true" className="text-sm font-normal text-[#555555] group-hover:text-black transition-colors">
                  →
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onNavigateWorks}
                className="group inline-flex items-center gap-2 text-sm font-normal text-[#555555] hover:text-black transition-colors uppercase cursor-pointer"
              >
                <span>WORKS</span>
                <span aria-hidden="true" className="text-sm font-normal text-[#555555] group-hover:text-black transition-colors">
                  →
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="border-t border-black/10 text-[11px] py-6 px-6 md:px-12 font-medium text-[#888888]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="tracking-wider">© 2026 KIM YEONG</p>
            <button
              type="button"
              onClick={onScrollToTop}
              className="tracking-wider uppercase text-[#555555] hover:text-black transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </footer>

      {/* ================= GALLERY LIGHTBOX MODAL ================= */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} 이미지 확대 보기`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[min(72rem,calc((100dvh-8.5rem)*16/9))] max-h-[calc(100dvh-2rem)] md:max-h-[calc(100dvh-4rem)] flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3 text-white/90 text-xs shrink-0">
              <span className="min-w-0 leading-snug">
                <strong className="font-semibold text-white">{activeSlide.title}</strong> ·{' '}
                {activeSlide.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="닫기"
                className="w-11 h-11 md:w-9 md:h-9 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-video max-h-[calc(100dvh-8.5rem)] bg-black rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
              <ResilientImage
                src={activeSlide.src}
                alt={`${activeSlide.title} — ${project.title}`}
                fallbackTitle={activeSlide.title}
                className={`w-full h-full object-cover ${activeSlide.objectPositionClass || 'object-center'}`}
              />
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-2.5 md:left-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-10 md:h-10 rounded-full bg-white/90 text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-2.5 md:right-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-10 md:h-10 rounded-full bg-white/90 text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
