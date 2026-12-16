import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { toPersianDigits } from '../utils/exhibitionUtils';
import { RevealSection } from './RevealSection';

export function ProjectsPortalSection() {
  const { projectsSection } = siteConfig;
  const [selectedId, setSelectedId] = useState<string>(
    projectsSection.previewCards[0]?.id ?? ''
  );

  const hasProjects = projectsSection.previewCards.length > 0;
  const selectedProject = hasProjects
    ? projectsSection.previewCards.find((p) => p.id === selectedId) ??
      projectsSection.previewCards[0]
    : undefined;

  return (
    <section
      id="projects-portal"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16"
    >
      <RevealSection>
        <div className="glass-panel-strong relative overflow-hidden rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-11">
          {/* Subtle corner ambient orange wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-orange-500/14 blur-3xl dark:bg-orange-500/18"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Overview & Primary Launch CTA */}
            <div className={`flex flex-col items-start ${hasProjects ? 'lg:col-span-5' : 'lg:col-span-7'}`}>
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-orange-700 dark:text-orange-400">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M10 2.5L17.5 6.5L10 10.5L2.5 6.5L10 2.5Z" />
                  <path d="M2.5 10.2L10 14.2L17.5 10.2" />
                  <path d="M2.5 13.8L10 17.8L17.5 13.8" />
                </svg>
                <span dir="ltr" className="font-latin tracking-wider uppercase">
                  {projectsSection.badgeText}
                </span>
              </div>

              <h2
                id="projects-heading"
                className="mt-3 text-balance text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-3xl lg:text-4xl"
              >
                {projectsSection.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-[1.95] text-slate-600 dark:text-slate-300 sm:text-base">
                {projectsSection.description}
              </p>

              {/* Editorial Status Summary Line */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-orange-700 dark:text-orange-400">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5L6.5 12L13 4.5" />
                  </svg>
                  {projectsSection.livePushBadge}
                </span>
                {hasProjects && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {toPersianDigits(projectsSection.previewCards.length)} نمونه اثر منتخب در پیش‌نمایش
                    </span>
                  </>
                )}
              </div>

              {/* Selected Project Curatorial Preview Box (only when projects exist) */}
              {selectedProject?.summary && (
                <div className="mt-6 w-full rounded-2xl border border-orange-500/20 bg-orange-50/55 p-4 dark:bg-orange-500/8">
                  <p className="text-xs font-bold text-orange-700 dark:text-orange-400">
                    چکیده اثر برگزیده: {selectedProject.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-7 text-slate-700 dark:text-slate-300">
                    {selectedProject.summary}
                  </p>
                </div>
              )}

              {/* Signature Glass-Orange Launch CTA matching Artemis Section */}
              <div className="mt-7 w-full sm:w-auto">
                <a
                  href={projectsSection.projectsPortalUrl}
                  target={projectsSection.openInNewTab ? '_blank' : undefined}
                  rel={projectsSection.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-orange-glass inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-center text-sm font-bold leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050507] sm:w-auto sm:whitespace-nowrap sm:px-7 sm:text-base"
                >
                  <span>{projectsSection.ctaButtonText}</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M13 7L5 15" />
                    <path d="M6 7H13V14" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right / End Column: Either Real Project Cards or Clean Empty-Ready Gallery Sanctuary */}
            {hasProjects ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:pb-4 lg:col-span-7">
                {projectsSection.previewCards.map((project, index) => {
                  const isSelected = project.id === selectedProject?.id;
                  const staggerOffset = index % 2 === 1 ? 'sm:translate-y-4' : '';

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      aria-pressed={isSelected}
                      className={`glass-subcard group flex flex-col items-start rounded-2xl p-5 text-right transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${staggerOffset} ${
                        isSelected
                          ? 'border-orange-500/45 bg-white/90 shadow-lg shadow-orange-500/8 dark:border-orange-400/50 dark:bg-white/8'
                          : 'hover:shadow-md'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-orange-700 dark:text-orange-400">
                          {project.category}
                        </span>
                        <span className="font-mono-tech shrink-0 text-[11px] opacity-70" dir="ltr">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base leading-7 font-extrabold text-slate-900 transition-colors group-hover:text-orange-700 dark:text-slate-50 dark:group-hover:text-orange-300">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
                        {project.studentTeam}
                      </p>

                      <div className="mt-4 flex w-full items-center justify-between border-t border-slate-900/7 pt-3 text-xs dark:border-white/10">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <circle cx="8" cy="8" r="6" strokeOpacity="0.35" />
                            <path d="M5.5 8.2L7.3 10L10.8 6.2" />
                          </svg>
                          {project.statusLabel}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 transition-colors group-hover:text-orange-600 dark:text-slate-400 dark:group-hover:text-orange-300">
                          {isSelected ? 'در حال مشاهده چکیده' : 'مشاهده چکیده'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="lg:col-span-5">
                <div className="glass-subcard relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-orange-500/30 px-6 py-10 text-center sm:px-8 sm:py-12">
                  {/* Minimalist Architectural Exhibition Emblem */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/15 to-amber-500/5 text-orange-600 dark:text-orange-400">
                    <svg
                      viewBox="0 0 32 32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                      aria-hidden="true"
                    >
                      <path d="M16 4L28 10.5L16 17L4 10.5L16 4Z" />
                      <path d="M4 16.5L16 23L28 16.5" />
                      <path d="M4 22.5L16 29L28 22.5" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-slate-900 dark:text-slate-100 sm:text-lg">
                    ویترین آثار دانش‌آموزان در حال تکمیل است
                  </h3>
                  <p className="mt-2.5 max-w-sm text-xs leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                    فهرست پروژه‌های منتخب این دوره به زودی پس از جمع‌بندی نهایی دبیرخانه پژوهش در این بخش نمایش داده خواهد شد.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
