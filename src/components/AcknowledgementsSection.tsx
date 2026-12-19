import { siteConfig } from '../config/siteConfig';
import { InstitutionalCrestFallback, ResilientImage } from './ProceduralVisuals';
import { RevealSection } from './RevealSection';

interface AcknowledgementsSectionProps {
  onBackToTop: () => void;
}

/**
 * Delicate Persian geometric astrolabe corner filigree SVG for the Scholar Quote Sanctuary.
 */
function AstrolabeCornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="118" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="0" cy="0" r="88" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="0" cy="0" r="56" stroke="currentColor" strokeWidth="1" />
      <path d="M0 0L128 36M0 0L104 82M0 0L72 114M0 0L32 132" stroke="currentColor" strokeWidth="0.9" />
      <polygon points="44,18 62,36 44,54 26,36" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function AcknowledgementsSection({ onBackToTop }: AcknowledgementsSectionProps) {
  const { quoteCard, acknowledgements, institutionalLogos, footer } =
    siteConfig.closingSection;

  return (
    <section
      id="acknowledgements"
      aria-labelledby="acknowledgements-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20"
    >
      {/* Sub-Block 4A: Iranian Scientist / Polymath Quote Sanctuary */}
      <RevealSection>
        <div className="glass-panel-strong relative overflow-hidden rounded-[30px] px-6 py-10 text-center sm:px-12 sm:py-14">
          {/* Corner Persian Astrolabe Geometric Ornaments */}
          <AstrolabeCornerOrnament className="pointer-events-none absolute top-0 left-0 h-32 w-32 text-orange-500 opacity-[0.13] dark:opacity-[0.18]" />
          <AstrolabeCornerOrnament className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 rotate-180 text-orange-500 opacity-[0.13] dark:opacity-[0.18]" />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <span className="text-xs font-bold tracking-wide text-orange-700 dark:text-orange-400">
              {quoteCard.sectionLabel}
            </span>

            {/* Oversized Translucent Orange Quotation Mark SVG */}
            <svg
              viewBox="0 0 64 48"
              fill="currentColor"
              className="mt-5 h-9 w-12 text-orange-500/35 dark:text-orange-400/35"
              aria-hidden="true"
            >
              <path d="M25.6 0C12.8 3.6 3.2 14.4 3.2 28.4C3.2 38.8 10 46 18.8 46C25.8 46 31.2 40.8 31.2 34C31.2 27.6 26.4 22.8 20.2 22.8C18.6 22.8 17 23.2 15.8 23.8C17.2 16.4 22.4 10.6 29.6 7.8L25.6 0ZM58.4 0C45.6 3.6 36 14.4 36 28.4C36 38.8 42.8 46 51.6 46C58.6 46 64 40.8 64 34C64 27.6 59.2 22.8 53 22.8C51.4 22.8 49.8 23.2 48.6 23.8C50 16.4 55.2 10.6 62.4 7.8L58.4 0Z" />
            </svg>

            <blockquote className="mt-5 text-balance text-xl leading-[1.95] font-bold text-slate-900 dark:text-slate-100 sm:text-2xl lg:text-[26px]">
              «{quoteCard.quoteText}»
            </blockquote>

            {/* Warm Orange Attribution Divider */}
            <div
              aria-hidden="true"
              className="mt-7 h-[2px] w-16 rounded-full bg-gradient-to-l from-orange-400 via-orange-500 to-orange-600"
            />

            <div className="mt-5 flex flex-col items-center gap-1">
              <p className="text-base font-extrabold text-slate-950 dark:text-white sm:text-lg">
                «{quoteCard.scholarName}»
              </p>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {quoteCard.scholarTitle}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {quoteCard.eraOrField}
              </p>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Sub-Block 4B: Multi-Title & Multi-Person Acknowledgements Grid */}
      <RevealSection delayMs={90} className="mt-14">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="acknowledgements-heading"
            className="text-balance text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-3xl"
          >
            {acknowledgements.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
            {acknowledgements.sectionSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {acknowledgements.groups.map((group) => {
            const isFeaturedCard = Boolean(group.link);
            return (
              <article
                key={group.id}
                className={`glass-panel glass-panel-hover flex flex-col rounded-3xl p-6 ${
                  isFeaturedCard ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Role Header */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-orange-700 dark:text-orange-400">
                    {group.badgeLabel}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-50">
                    {group.roleTitle}
                  </h3>
                </div>

                {/* Honored Institutions / Individuals List */}
                <ul className="mt-4 divide-y divide-slate-900/8 border-t border-slate-900/8 dark:divide-white/10 dark:border-white/10">
                  {group.people.map((person, pIdx) => (
                    <li key={`${group.id}-${pIdx}`} className="py-3 first:pt-3.5 last:pb-0">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {person.name}
                      </p>
                      {person.subtitle && (
                        <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                          {person.subtitle}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Optional External Profile Link (e.g. Developer GitHub) */}
                {group.link && (
                  <div className="mt-auto pt-5">
                    <a
                      href={group.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-subcard group inline-flex min-h-[46px] flex-wrap items-center gap-3 rounded-2xl border border-orange-500/25 px-4 py-2.5 text-sm font-bold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/50 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-slate-100 dark:hover:text-orange-300"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-transform duration-200 group-hover:scale-105 dark:bg-white dark:text-slate-950">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                      </span>
                      <span>{group.link.label}</span>
                      <span
                        dir="ltr"
                        className="font-mono-tech rounded-lg bg-orange-500/12 px-2 py-0.5 text-xs font-semibold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300"
                      >
                        {group.link.handle}
                      </span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </RevealSection>

      {/* Sub-Block 4C: University, Academic & Institutional Logos Bar */}
      <RevealSection delayMs={120} className="mt-12 sm:mt-14">
        <div className="glass-panel rounded-3xl p-5 sm:p-8">
          <h3 className="text-center text-sm font-extrabold text-slate-800 dark:text-slate-100 sm:text-base">
            {institutionalLogos.sectionTitle}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {institutionalLogos.logos.map((logo, idx) => {
              const isSchoolSeal = logo.id === 'logo-school';
              const cardContent = (
                <div className="glass-subcard group flex h-full flex-col items-center rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10">
                  <div
                    className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28 ${
                      isSchoolSeal
                        ? 'border border-orange-500/30 bg-white/95 p-1.5 shadow-md shadow-orange-500/12 dark:bg-black'
                        : ''
                    }`}
                  >
                    <ResilientImage
                      src={logo.logoLitePath ?? logo.logoPath}
                      hdSrc={logo.logoLitePath ? logo.logoPath : undefined}
                      alt={logo.name}
                      className={
                        isSchoolSeal
                          ? 'h-full w-full object-contain'
                          : 'h-full w-full rounded-2xl border border-orange-500/20 bg-white/95 object-contain p-2 shadow-sm'
                      }
                      fallback={
                        <InstitutionalCrestFallback index={logo.fallbackVariant ?? idx} />
                      }
                    />
                  </div>
                  <p className="mt-4 text-sm font-extrabold text-slate-900 transition-colors group-hover:text-orange-700 dark:text-slate-100 dark:group-hover:text-orange-300">
                    {logo.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {logo.department}
                  </p>
                </div>
              );

              if (logo.websiteUrl) {
                return (
                  <a
                    key={logo.id}
                    href={logo.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {cardContent}
                  </a>
                );
              }

              return <div key={logo.id}>{cardContent}</div>;
            })}
          </div>
        </div>
      </RevealSection>

      {/* Sub-Block 4D: Minimalist RTL Colophon & Back-to-Top Trigger */}
      <footer className="mt-12 border-t border-orange-500/15 pt-7">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 dark:text-slate-400 sm:justify-start sm:text-sm">
            <span className="text-slate-800 dark:text-slate-200">{footer.copyrightText}</span>
            <span aria-hidden="true" className="text-orange-500">
              ·
            </span>
            <span>{footer.editionTag}</span>
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="بازگشت به بالای صفحه"
            className="glass-panel glass-panel-hover inline-flex min-h-[42px] items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold text-slate-700 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95 dark:text-slate-200 dark:hover:text-orange-300"
          >
            <span>بازگشت به بالا</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 text-orange-500"
              aria-hidden="true"
            >
              <path d="M5 12.5L10 7.5L15 12.5" />
            </svg>
          </button>
        </div>
      </footer>
    </section>
  );
}
