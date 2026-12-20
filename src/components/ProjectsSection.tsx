import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHOWCASE_ITEMS, ShowcaseItem } from '../data/portfolio';

type FilterOption = 'All' | 'Project' | 'Training' | 'Foundations';

const FILTERS: FilterOption[] = ['All', 'Project', 'Training', 'Foundations'];

interface ProjectsSectionProps {
  onSelectProject: (item: ShowcaseItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    filter === 'All' ? SHOWCASE_ITEMS : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="projects" className="bg-[#0E0C0B] py-24 text-[#FAF8F4] md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header row + interactive filter tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FAF8F4]/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#E07A48]">Selected Work</p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-tight text-[#FAF8F4] text-balance">
              Things I’ve built
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter showcase items"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#1A1614] p-1"
          >
            {FILTERS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#FAF8F4] text-[#0E0C0B]'
                      : 'text-[#B8AEA5] hover:text-[#FAF8F4]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleItems.map((item) => {
            const isWide = filter === 'All' && item.featured;
            const imgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#FAF8F4]/10 bg-[#171412] transition-colors duration-200 hover:border-[#E07A48]/50 ${
                  isWide ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="flex flex-1 flex-col text-left cursor-pointer"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#13100E] ${
                      isWide ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#211A16] to-[#100E0D] p-8 text-center">
                        <p className="font-display text-3xl text-[#FAF8F4]">{item.title}</p>
                        <p className="mt-2 text-xs text-[#B8AEA5]">{item.subtitle}</p>
                      </div>
                    )}

                    {/* Measured contrast scrim for crisp readability */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/90 via-[#0E0C0B]/30 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Corner action indicator */}
                    <span
                      className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF8F4]/25 bg-[#0E0C0B]/60 text-[#FAF8F4] backdrop-blur-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#BA5525] group-hover:border-[#BA5525]"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex-1 px-6 pt-6 md:px-8 md:pt-8">
                    <p className="text-xs font-medium tracking-wide text-[#E07A48]">{item.meta}</p>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#FAF8F4] md:text-3xl">
                        {item.title}
                      </h3>
                      <span className="text-sm text-[#B8AEA5]">{item.subtitle}</span>
                    </div>
                    <p className="mt-3 max-w-3xl text-sm leading-[1.65] text-[#C8BEB5] md:text-[15px]">
                      {item.summary}
                    </p>
                  </div>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-5 pb-6 md:px-8 md:pb-8">
                  <button
                    type="button"
                    onClick={() => onSelectProject(item)}
                    className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-[#FAF8F4] transition-colors hover:text-[#E07A48] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {item.interactiveDemo
                        ? 'Open case study & interactive preview'
                        : 'View details'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#FAF8F4]/30 pb-0.5 text-sm font-medium text-[#E07A48] transition-colors hover:border-[#E07A48] hover:text-[#FAF8F4] whitespace-nowrap shrink-0"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
