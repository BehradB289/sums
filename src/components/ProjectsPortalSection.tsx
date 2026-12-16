import { siteConfig } from '../config/siteConfig';
import { RevealSection } from './RevealSection';

export function ProjectsPortalSection() {
  const { projectsSection } = siteConfig;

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
            {/* Editorial Overview & Primary Vitrin Launch CTA (7 cols) */}
            <div className="flex flex-col items-start lg:col-span-7">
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
              <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-orange-700 dark:text-orange-400">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M3 8.5L6.5 12L13 4.5" />
                </svg>
                <span>{projectsSection.livePushBadge}</span>
              </div>

              {/* Signature Glass-Orange Launch CTA to Online Vitrin */}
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

            {/* Dedicated Editorial Vitrin Guide Panel (5 cols) */}
            <div className="lg:col-span-5">
              <div className="glass-subcard relative overflow-hidden rounded-3xl p-5 sm:p-7">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/15 to-amber-500/5 text-orange-600 dark:text-orange-400">
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M14 3.5L24.5 9L14 14.5L3.5 9L14 3.5Z" />
                      <path d="M3.5 14L14 19.5L24.5 14" />
                      <path d="M3.5 19L14 24.5L24.5 19" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold leading-6 text-slate-900 dark:text-slate-50 sm:text-base">
                      {projectsSection.vitrinCardTitle}
                    </h3>
                  </div>
                </div>

                <p className="mt-3.5 text-xs leading-7 text-slate-600 dark:text-slate-300 sm:text-[13px]">
                  {projectsSection.vitrinCardDescription}
                </p>

                <ul className="mt-5 divide-y divide-slate-900/8 border-t border-slate-900/8 dark:divide-white/10 dark:border-white/10">
                  {projectsSection.vitrinHighlights.map((item, idx) => (
                    <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-4 last:pb-0">
                      <span
                        dir="ltr"
                        className="font-mono-tech mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-[11px] font-bold text-orange-700 dark:text-orange-300"
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold leading-6 text-slate-900 dark:text-slate-100 sm:text-[13px]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-6 text-slate-500 dark:text-slate-400 sm:text-xs">
                          {item.subtitle}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
